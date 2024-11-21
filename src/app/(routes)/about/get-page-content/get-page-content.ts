import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { AboutPageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<AboutPageContent> => {
  const query = groq`
    *[_type == 'donate' && !(_id in path('drafts.**'))][0]{
      _id,
      _type,
      donateTitle,
      donateSubtitle,
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'aboutPageContent-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch about page content:', error);
    throw new SanityFetchError('Failed to fetch about page content');
  }
};
