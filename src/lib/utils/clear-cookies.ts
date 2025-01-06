import { ConsentCategory } from '@/lib/common-types/consent';

export const removeCookies = (revokedCategories: ConsentCategory[]): void => {
  // Helper function to remove Stripe's 'm' cookie across multiple domains
  const removeStripeMCookie = () => {
    const domains = ['m.stripe.com', '.m.stripe.com', 'stripe.com', '.stripe.com'];

    domains.forEach((domain) => {
      document.cookie = `m=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure; samesite=none`;
      document.cookie = `m=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure`;
    });
  };

  const cookies = document.cookie.split(';');

  revokedCategories.forEach((category) => {
    if (category === 'payment') {
      removeStripeMCookie();

      // Remove all Stripe-related cookies
      cookies.forEach((cookie) => {
        const [name] = cookie.split('=').map((c) => c.trim());
        if (name.includes('stripe') || name === 'm') {
          const domains = ['.stripe.com', 'm.stripe.com', 'b.stripe.com', '.stripe.network', window.location.hostname];

          domains.forEach((domain) => {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure; samesite=none`;
          });
        }
      });
    }
  });

  // Verify that the 'm' cookie was properly removed
  const verifyMCookieRemoval = () => {
    const allCookies = document.cookie.split(';');
    return !allCookies.some((cookie) => cookie.trim().startsWith('m='));
  };

  // Additional cleanup using iframe if needed
  if (!verifyMCookieRemoval()) {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = 'about:blank';
    document.body.appendChild(iframe);

    if (iframe.contentWindow) {
      iframe.contentWindow.document.cookie = 'm=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=m.stripe.com; secure; samesite=none';
    }

    document.body.removeChild(iframe);
  }
};
