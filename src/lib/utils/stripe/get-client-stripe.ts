let stripePromise: Promise<any> | null = null;
let stripeInstance: any = null;

export async function getClientStripe(): Promise<any> {
  if (stripeInstance) {
    return stripeInstance;
  }

  try {
    const { loadStripe } = await import('@stripe/stripe-js');

    if (!stripePromise) {
      stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
    }

    stripeInstance = await stripePromise;
    return stripeInstance;
  } catch (error) {
    console.error('Failed to load Stripe:', error);
    throw error;
  }
}

export function cleanupStripe(): void {
  stripePromise = null;
  stripeInstance = null;

  const stripeElements = document.querySelectorAll('[data-stripe], iframe[src*="stripe"]');
  stripeElements.forEach((element) => element.remove());

  document.cookie.split(';').forEach((cookie) => {
    const [name] = cookie.split('=').map((c) => c.trim());
    if (name.includes('stripe') || name === 'm') {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.stripe.com; secure; samesite=none`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=m.stripe.com; secure; samesite=none`;
    }
  });
}
