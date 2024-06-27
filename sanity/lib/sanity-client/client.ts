import { createClient } from 'next-sanity';

export const client = createClient({
  apiVersion: '2024-04-02',
  dataset: 'development',
  projectId: 'hc65fbd9',
  useCdn: false,
});
