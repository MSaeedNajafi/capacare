import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { ContactPageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<ContactPageContent> => {
  const query = groq`
    *[_type == 'contact' && !(_id in path('drafts.**'))][0]{
      _id,
      _type,
      contactTitle,
      contactSubtitle,
      featuredImage{
        'image': image.asset,
         alt
      },
      formSectionTitle,
      formSectionSubtitle,
      "contactForm": contactForm-> {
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
        },
        submitButtonText
      }
    }`;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'contact-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch contact page content:', error);
    throw new SanityFetchError('Failed to fetch contact page content');
  }
};
