# Google reCAPTCHA Configuration

## Overview

Google reCAPTCHA v3 protects the website's forms from spam by performing automated checks before any form submissions are processed and sent via email.

If you need to set up a new reCAPTCHA (either due to issues with the existing one or for development testing), follow the instructions below.

## Setting up reCAPTCHA for Production Environment

1. Create a new reCAPTCHA:

- Go to https://www.google.com/recaptcha/admin/create
- Select "reCAPTCHA v3" with score-based protection
- Add the domain: capacare.org
- Click Submit to generate your site keys

2. Update Vercel Environment:

- Go to Vercel environment variables: https://vercel.com/capacares-projects/capacare/settings/environment-variables
- Update these variables with your new keys:
  - NEXT_PUBLIC_CAPTCHA_KEY (your site key)
  - RECAPTCHA_SECRET_KEY (your secret key)

3. Deploy the Changes:

- Visit https://vercel.com/capacares-projects/capacare
- Under "Active Branches", click the three dots next to "main"
- Select "Redeploy"

4. Test the Setup:

- Navigate to any page with a form
- Fill out and submit the form
- If successful: You'll be able to submit the form and send an email
- If failed: You'll receive a reCAPTCHA error message

## Setting up reCAPTCHA for Development Environment

1. Create a new reCAPTCHA:

- Go to https://www.google.com/recaptcha/admin/create
- Select "reCAPTCHA v3" with score-based protection
- Add the domain: localhost
- Click Submit to generate your site keys

2. Update Local Environment:

- Open your project's `.env` file
- Update these environment variables:
  - NEXT_PUBLIC_CAPTCHA_KEY (your site key)
  - RECAPTCHA_SECRET_KEY (your secret key)

3. Test the Setup:

- Start your development server
- Navigate to any page with a form
- Fill out and submit the form
- If successful: You'll be able to submit the form and send an email
- If failed: You'll receive a reCAPTCHA error message

## Important Notes

- Always keep your secret keys confidential
- The site key is public and can be safely used in client-side code
- The secret key is used on the next.js server and is not exposed to the client
- For development, make sure to use localhost in your domain settings
- Different keys should be used for development and production environments
