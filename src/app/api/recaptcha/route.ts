/**
 * Validates a Google reCAPTCHA token from form submissions
 *
 * This endpoint accepts a POST request with form data containing a reCAPTCHA token
 * and verifies it using Google's reCAPTCHA service to prevent automated form submissions.
 *
 * @param request - Request with formData containing:
 *   - captchaToken: string - The reCAPTCHA response token to validate
 *
 * @returns {Object} JSON response
 *   Success: { success: true }
 *   Validation Error: { error: string } with appropriate status code
 *   Server Error: { error: 'Internal server error' } with 500 status
 *
 * @example
 * POST /api/validate-captcha
 * FormData:
 *   captchaToken: "03AGdBq24T..."
 */

import { NextResponse } from 'next/server';
import { validateCaptchaToken } from '@/app/api/utils/captcha';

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
