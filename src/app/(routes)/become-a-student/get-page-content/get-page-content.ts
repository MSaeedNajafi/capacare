import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { SanityFetchError } from '@/lib/common-types/fetch-error';
import { BecomeAStudentPageContent } from '@/app/(routes)/become-a-student/query-types';

export const getPageContent = async (): Promise<BecomeAStudentPageContent> => {
  const query = groq`
    *[_type == 'student' && !(_id in path('drafts.**'))][0]{
      becomeStudentTitle,
      becomeStudentSubtitle,
      applicationSectionTitle,
      applicationSectionSubtitle,
      "applicationForm": applicationForm-> {
        _id,
        _type,
        title,
        "fields": fields[] {
          _key,
          label,
          "identifier": identifier.current,
          type,
          required,
          placeholder,
          options,
          acceptedFileTypes,
          maxFileSize,
        },
        submitButtonText
      }
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'becomeAStudent-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    throw new SanityFetchError('Failed to fetch Become a student page content');
  }
};
