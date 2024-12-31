import { createClient } from 'next-sanity';
import { sanityClientConfig } from '@/lib/sanity/sanity-client-config';

export const frontendClient = createClient({
  ...sanityClientConfig,
  // This should help identify where requests are coming from in the logs.
  requestTagPrefix: 'frontend',
});
