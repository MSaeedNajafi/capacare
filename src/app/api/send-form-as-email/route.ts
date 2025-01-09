/**
 * Processes contact form submissions and sends them via email using Gmail
 *
 * This endpoint handles form submissions with dynamic fields and file attachments.
 * It validates the submission using reCAPTCHA, processes any uploaded files,
 * and sends an email containing the form data in both HTML and plain text formats.
 *
 * @param request - NextRequest with formData containing:
 *   - captchaToken: string - reCAPTCHA token for validation
 *   - formConfig: JSON string containing:
 *     - fields: Array of field configurations with:
 *       - identifier: string
 *       - label: string
 *       - type: string ('text' | 'file' | etc.)
 *     - emailSubject: string (optional)
 *   - [field.identifier]: string | File - Form field values matching formConfig
 *
 * @returns {Object} JSON response
 *   Success: { message: 'Email sent successfully' }
 *   Validation Error: { error: string } with appropriate status
 *   Server Error: { message: 'Failed to send email', error: string } with 500 status
 *
 * Features:
 * - Dynamic form field handling based on provided configuration
 * - File attachment support with buffer conversion
 * - Dual-format email content (HTML and plain text)
 * - reCAPTCHA protection against spam
 *
 * @example
 * POST /api/contact
 * FormData:
 *   captchaToken: "03AGdBq24..."
 *   formConfig: {
 *     "fields": [
 *       {"identifier": "name", "label": "Full Name", "type": "text"},
 *       {"identifier": "resume", "label": "Resume", "type": "file"}
 *     ],
 *     "emailSubject": "New Contact Form Submission"
 *   }
 *   name: "John Doe"
 *   resume: [File]
 */

import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { validateCaptchaToken } from '@/app/api/utils/captcha';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

async function fileToBuffer(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

export async function POST(request: NextRequest) {
  try {
    const formDataRaw = await request.formData();
    const captchaToken = formDataRaw.get('captchaToken');

    const validation = await validateCaptchaToken(captchaToken);
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: validation.status });
    }

    const formConfig = JSON.parse(formDataRaw.get('formConfig') as string);
    const formData: { [key: string]: string | File } = {};

    for (const [key, value] of formDataRaw.entries()) {
      if (key !== 'formConfig' && key !== 'captchaToken') {
        formData[key] = value;
      }
    }

    const attachments = await Promise.all(
      formConfig.fields
        .filter((field: any) => field.type === 'file')
        .map(async (field: any) => {
          const file = formData[field.identifier] as File;
          if (file) {
            const buffer = await fileToBuffer(file);
            return {
              filename: file.name,
              content: buffer,
              contentType: file.type,
            };
          }
          return null;
        }),
    );

    const validAttachments = attachments.filter(Boolean);

    const htmlContent = `
      <h2>New Contact Form Submission</h2>
      <div style="font-family: Arial, sans-serif; max-width: 600px;">
        ${formConfig.fields
          .map((field: any) => {
            if (field.type === 'file') {
              const file = formData[field.identifier] as File;
              return `
                <div style="margin-bottom: 15px;">
                  <strong style="color: #666;">${field.label}:</strong>
                  <div style="margin-top: 5px;">
                    ${file ? `Attached file: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)` : 'No file uploaded'}
                  </div>
                </div>
              `;
            }
            return `
              <div style="margin-bottom: 15px;">
                <strong style="color: #666;">${field.label}:</strong>
                <div style="margin-top: 5px;">${formData[field.identifier] || 'Not provided'}</div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    const textContent = formConfig.fields
      .map((field: any) => {
        if (field.type === 'file') {
          const file = formData[field.identifier] as File;
          return `${field.label}: ${file ? `Attached file: ${file.name}` : 'No file uploaded'}`;
        }
        return `${field.label}: ${formData[field.identifier] || 'Not provided'}`;
      })
      .join('\n\n');

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.CONTACT_EMAIL ?? process.env.GMAIL_USER,
      subject: formConfig.emailSubject || 'New Contact Form Submission',
      text: textContent,
      html: htmlContent,
      attachments: validAttachments,
    });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Failed to send email:', error);
    return NextResponse.json(
      {
        message: 'Failed to send email',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    );
  }
}
