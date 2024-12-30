import { NextResponse } from 'next/server';
import { validateCaptchaToken } from '@/app/api/utils/captcha'; // Update import path

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const captchaToken = formData.get('captchaToken');

    const validation = await validateCaptchaToken(captchaToken);
    if (!validation.isValid) {
      return NextResponse.json({ error: validation.error }, { status: validation.status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
