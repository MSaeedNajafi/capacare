import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  try {
    const { formData, formConfig } = await request.json();

    const htmlContent = `
      <h2>New Contact Form Submission</h2>
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 20px auto;">
        ${formConfig.fields
          .map(
            (field: any) => `
          <div style="margin-bottom: 15px;">
            <strong style="color: #666;">${field.label}:</strong>
            <div style="margin-top: 5px;">${formData[field.identifier] || 'Not provided'}</div>
          </div>
        `,
          )
          .join('')}
      </div>
    `;

    const textContent = formConfig.fields.map((field: any) => `${field.label}: ${formData[field.identifier] || 'Not provided'}`).join('\n\n');

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: formConfig.emailSubject || 'New Contact Form Submission',
      text: textContent,
      html: htmlContent,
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
