import { createClient } from 'next-sanity';
import { sanityClientConfig } from '@/lib/sanity/sanity-client-config';

/**
 * Client for backend use
 * Contains secret values that SHOULD NOT be revealed to the frontend
 */
export const backendClient = createClient({
  ...sanityClientConfig,
  token: process.env.SANITY_API_TOKEN,
  requestTagPrefix: 'backend',
  useCdn: false, // Disable CDN for admin operations to ensure fresh data
});
