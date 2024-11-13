import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { BecomeATrainerPageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<BecomeATrainerPageContent> => {
  const query = groq`
    *[_type == 'becomeATrainer' && !(_id in path('drafts.**'))][0]{
      _id,
      _type,
      becomeATrainerTitle,
      becomeATrainerSubtitle,
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'becomeATrainer-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch become a trainer page content:', error);
    throw new SanityFetchError('Failed to fetch become a trainer page content');
  }
};
