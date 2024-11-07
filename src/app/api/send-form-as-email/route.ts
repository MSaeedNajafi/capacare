import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function GET() {
  console.log(process.env.GMAIL_USER);
  console.log(process.env.GMAIL_APP_PASSWORD);

  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: 'Test Email from Next.js',
      text: 'This is a test email from your Next.js application!',
      html: `
        <h1>Test Email</h1>
        <p>This is a test email sent from your Next.js application using Nodemailer!</p>
        <p>If you're seeing this, your email configuration is working correctly.</p>
      `,
    });

    return NextResponse.json({ message: 'Test email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Failed to send email:', error);
    return NextResponse.json({ message: 'Failed to send email', error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
