export const sanityClientConfig = {
  apiVersion: '2024-04-02',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  perspective: 'published',
  useCdn: true,
} as const;
