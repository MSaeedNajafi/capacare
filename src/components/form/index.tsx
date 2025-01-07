/**
 * ContactForm Component - A secure, consent-aware form implementation with reCAPTCHA integration.
 *
 * Features:
 * - Cookie consent management for reCAPTCHA
 * - Server-side rendering compatibility with 'use client' directive
 * - Loading state handling
 * - Conditional rendering based on consent status
 * - Integrated reCAPTCHA v3 protection
 * - Custom form rendering support
 *
 * The component implements a progressive enhancement approach:
 * 1. First checks for cookie consent
 * 2. Shows loading state during consent check
 * 3. Displays consent placeholder if reCAPTCHA is not approved
 * 4. Renders the full dynamic form based on sanity schema with reCAPTCHA protection when consent is granted
 *
 * @prop form - The form configuration object passed to FormRenderer
 * @type {ContactFormProps} - Defines the structure of form data and configuration
 *
 * Dependencies:
 * - next-recaptcha-v3: Provides reCAPTCHA integration
 * - useCookieConsent: Custom hook for managing cookie consent
 * - FormRenderer: Component for rendering the actual form structure
 *
 * Environment Requirements:
 * - NEXT_PUBLIC_CAPTCHA_KEY: Environment variable for reCAPTCHA configuration
 */

'use client';

import { ContactFormProps } from '@/lib/common-types/custom-form';
import { ReCaptchaProvider } from 'next-recaptcha-v3';
import { ReCaptchaConsentPlaceholder } from '@/components/form/security-consent-placeholder';
import { LoadingSpinner } from '@/components/loading-spinner/loading-spinner';
import { FormRenderer } from '@/components/form/form-renderer/form-renderer';
import { useCookieConsent } from '@/hooks/use-cookie-consent';

export function ContactForm({ form }: ContactFormProps) {
  const { isChecking, consentStatus } = useCookieConsent(['recaptcha']);

  if (isChecking) {
    return <LoadingSpinner />;
  }

  if (!consentStatus.recaptcha) {
    return <ReCaptchaConsentPlaceholder />;
  }

  return (
    <ReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_CAPTCHA_KEY}>
      <FormRenderer form={form} />
    </ReCaptchaProvider>
  );
}
