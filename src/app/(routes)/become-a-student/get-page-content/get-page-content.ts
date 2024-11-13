import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { SanityFetchError } from '@/lib/common-types/fetch-error';
import { BecomeAStudentPageContent } from '@/app/(routes)/become-a-student/query-types';

export const getPageContent = async (): Promise<BecomeAStudentPageContent> => {
  const query = groq`
    *[_type == 'becomeATrainer' && !(_id in path('drafts.**'))][0]{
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
        tag: 'becomeATrainer-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch become a trainer page content:', error);
    throw new SanityFetchError('Failed to fetch become a trainer page content');
  }
};
