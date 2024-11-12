import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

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
    // Get form data from the multipart request
    const formDataRaw = await request.formData();

    // Parse the form configuration
    const formConfig = JSON.parse(formDataRaw.get('formConfig') as string);

    // Create an object to store form values
    const formData: { [key: string]: string | File } = {};

    // Collect all form fields and files
    for (const [key, value] of formDataRaw.entries()) {
      if (key !== 'formConfig') {
        formData[key] = value;
      }
    }

    // Prepare attachments for email
    const attachments = await Promise.all(
      formConfig.fields
        .filter((field: any) => field.type === 'file')
        .map(async (field: any) => {
          const file = formData[field.identifier] as File;
          if (file) {
            // Convert File to Buffer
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

    // Filter out null values
    const validAttachments = attachments.filter(Boolean);

    // Create HTML content for email
    const htmlContent = `
      <h2>New Contact Form Submission</h2>
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 20px auto;">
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

    // Create plain text content
    const textContent = formConfig.fields
      .map((field: any) => {
        if (field.type === 'file') {
          const file = formData[field.identifier] as File;
          return `${field.label}: ${file ? `Attached file: ${file.name}` : 'No file uploaded'}`;
        }
        return `${field.label}: ${formData[field.identifier] || 'Not provided'}`;
      })
      .join('\n\n');

    // Send email with attachments
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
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
