import { createClient } from 'next-sanity';

export const client = createClient({
  apiVersion: '2024-04-02',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  // TODO: If live preview is implemented this will have to be dynamically set to draft or published based on live-preview env variable.
  perspective: 'published',
  // TODO: If live preview is implemented, useCdn has to be true so it will have to be dynamically set based on live-preview env variable.
  useCdn: true,
  // This should help identify where requests are coming from in the logs.
  requestTagPrefix: 'frontend',
  token:
    'sk0QtzbehPIvFqHtp5sQdDUsSK2JYvFajzBd5LnSeyFbWkjCAUF6TJlv0w5sihDyxR6mBk3zu76PVsU5pGZLf9oGRTRmJmJvNV0lwXRmD0AQzgQNOhkNaO8HqGY1fwET0lLzY9UFYOPJRFhYZ1xBib07WTYkl1H41rwveylJsWNFlSnp0CJw',
});
