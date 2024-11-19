import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { HomepageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into typeGen for Sanity.
export const getPageContent = async (): Promise<HomepageContent> => {
  const query = groq`
    *[_type == 'home']{
        title,
        pageBuilder[]{
          _type,
          _key,
          // Hero reference
          _type == "hero" => {
            // "hero": @->{
            //   heroSlides[]{
            //     toptitle,
            //     maintitle,
            //     subtitle,
            //     heroCtas[]{
            //       // Add your CTA fields here
            //     },
            //     heroImage{
            //       'image': image.asset,
            //       alt
            //     }
            //   }
            // }
          },
        }
      }
  `;

  try {
    return await client.fetch(query, {}, { tag: 'homepage-getPageContent', next: { revalidate: 60 } });
  } catch (error: unknown) {
    console.error('Failed to fetch page content:', error);
    throw new SanityFetchError('Failed to fetch homepage content');
  }
};
