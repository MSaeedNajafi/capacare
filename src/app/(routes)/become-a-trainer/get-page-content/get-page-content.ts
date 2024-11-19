import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { BecomeATrainerPageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<BecomeATrainerPageContent> => {
  const query = groq`
    *[_type == 'trainer' && !(_id in path('drafts.**'))][0]{
      becomeTrainerTitle,
      becomeTrainerSubtitle,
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
        tag: 'becomeATrainer-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    throw new SanityFetchError('Failed to fetch become a trainer page content');
  }
};
