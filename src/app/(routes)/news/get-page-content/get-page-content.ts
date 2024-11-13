import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { NewsPageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<NewsPageContent> => {
  const query = groq`
    *[_type == 'news' && !(_id in path('drafts.**'))][0]{
      _id,
      _type,
      newsTitle,
      newsSubtitle,
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'news-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch news page content:', error);
    throw new SanityFetchError('Failed to fetch news page content');
  }
};
