import { CookieCategories } from '@/lib/common-types/consent';

export const cookieCategories: CookieCategories = {
  necessary: {
    title: 'Essential Cookies',
    description:
      'Required for the website to function properly. These cookies enable basic functions like page navigation, secure areas, and proper website operation.',
    required: true,
  },
  functional: {
    title: 'Functional Cookies',
    description:
      'Enable enhanced features and website performance monitoring through Vercels platform. These cookies help us improve your experience.',
  },
  recaptcha: {
    title: 'Security Cookies (reCAPTCHA)',
    description: 'Power our anti-spam system to protect our contact forms from automated bots. These cookies are from Google reCAPTCHA service.',
  },
  payment: {
    title: 'Payment Processing Cookies',
    description:
      'Enable secure donation processing through Stripe. These cookies are essential only when making donations and are only set when you use the donation feature.',
  },
};
