'use client';

import { ContactFormProps } from '@/lib/common-types/custom-form';
import { ReCaptchaProvider } from 'next-recaptcha-v3';
import { ReCaptchaConsentPlaceholder } from '@/components/form/security-consent-placeholder';
import { LoadingSpinner } from '@/components/loading-spinner';
import { FormRenderer } from '@/components/form/form-renderer';
import { useCookieConsent } from '@/hooks/use-cookie-consent';

function ContactFormContent({ form }: ContactFormProps) {
  const { isChecking, consentStatus } = useCookieConsent(['recaptcha']);

  if (isChecking) {
    return <LoadingSpinner />;
  }

  if (!consentStatus.recaptcha) {
    return <ReCaptchaConsentPlaceholder />;
  }

  return <FormRenderer form={form} />;
}

export function ContactForm(props: ContactFormProps) {
  return (
    <ReCaptchaProvider reCaptchaKey={process.env.NEXT_PUBLIC_CAPTCHA_KEY}>
      <ContactFormContent {...props} />
    </ReCaptchaProvider>
  );
}
