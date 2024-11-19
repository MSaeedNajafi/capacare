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
