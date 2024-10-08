import { groq } from 'next-sanity';
import { client } from '../../../../lib/sanity/client';
import { HomepageContent } from '../query-types';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into typeGen for Sanity.
export const getPageContent = async (): Promise<HomepageContent | Record<string, string>> => {
  // const query = groq`
  //   *[_type == 'homepage' && !(_id in path('drafts.**'))][0]{
  //     // Reference projection
  //     heroSection->{
  //       // Array projection
  //       heroSectionSlides[]{
  //         title,
  //         subtitle,
  //         heroCtas[]{
  //           label,
  //           href,
  //           buttonType
  //         },
  //         // Object projection
  //         heroImage{
  //           'image': image.asset,
  //             alt
  //         }
  //       }
  //     },
  //       // Array of type reference projection
  //       sponsors[]->{
  //         sponsorName,
  //         sponsorDescription,
  //         sponsorUrl,
  //         sponsorLogo{
  //           'image': image.asset,
  //           alt
  //         }
  //       },
  //       news[]->{
  //         'newsImage': featuredImage{
  //           'image': image.asset,
  //           alt
  //         },
  //         authorName,
  //           title,
  //           portableTextEditor,
  //           'publishedDate': _createdAt,
  //         }
  //     }`;

  const query = groq`
    *[_type == 'homepage' && !(_id in path('drafts.**'))][0] {
        portableTextTest
    }`;

  try {
    const data = await client.fetch(query, {}, { tag: 'homepage-getPageContent', next: { revalidate: 60 } });

    return data;
  } catch (error) {
    // TODO - Look into implementing better error handling.
    console.error('Failed to fetch page content:', error);
    return { error: 'Failed to fetch page content' };
  }
};
