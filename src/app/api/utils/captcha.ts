/**
 * Utility functions for Google reCAPTCHA v3 token verification
 */

/**
 * Verifies a reCAPTCHA token with Google's verification API
 *
 * Makes a request to Google's siteverify endpoint to validate the token
 * and checks if the returned score meets the minimum threshold (0.5).
 *
 * @param token - reCAPTCHA response token from client
 * @returns {Promise<boolean>} True if verification succeeds and score > 0.5
 */
export async function verifyCaptcha(token: string) {
  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    });

    const data = await response.json();
    return data.success && data.score > 0.5;
  } catch (error) {
    console.error('reCAPTCHA verification failed:', error);
    return false;
  }
}

/**
 * Validates a reCAPTCHA token from form submission
 *
 * Performs validation checks on the token:
 * 1. Verifies token exists and is a string
 * 2. Validates token with Google's reCAPTCHA service
 *
 * @param token - FormDataEntryValue from form submission
 * @returns {Promise<Object>} Validation result containing:
 *   - isValid: boolean
 *   - error: string | null - Error message if validation fails
 *   - status: number - HTTP status code (200, 400, or 401)
 */
export async function validateCaptchaToken(token: FormDataEntryValue | null) {
  if (!token || token instanceof File) {
    return {
      isValid: false,
      error: 'CAPTCHA token missing',
      status: 400,
    };
  }

  const isValid = await verifyCaptcha(token);
  if (!isValid) {
    return {
      isValid: false,
      error: 'CAPTCHA verification failed',
      status: 401,
    };
  }

  return {
    isValid: true,
    error: null,
    status: 200,
  };
}
