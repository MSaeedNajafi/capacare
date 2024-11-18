import { NextResponse } from 'next/server';

async function verifyCaptcha(token: string) {
  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
  });

  const data = await response.json();
  return data.success && data.score > 0.5;
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const captchaToken = formData.get('captchaToken');

  if (!captchaToken) {
    return NextResponse.json({ error: 'CAPTCHA token missing' }, { status: 400 });
  }

  const isValid = await verifyCaptcha(captchaToken as string);
  if (!isValid) {
    return NextResponse.json({ error: 'CAPTCHA verification failed' }, { status: 400 });
  }
}
