import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { HomepageContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into typeGen for Sanity.
export const getPageContent = async (): Promise<HomepageContent> => {
  const query = groq`
    *[_type == 'homepage' && !(_id in path('drafts.**'))][0]{
      // Reference projection
      heroSection->{
        // Array projection
        heroSectionSlides[]{
          topTitle,
          mainTitle,
          subTitle,
          heroCtas[]{
            label,
            href,
            buttonType
          },
          // Object projection
          heroImage{
            'image': image.asset,
              alt
          }
        }
      },
      // Array of type reference projection
      sponsorSectionTitle,
      sponsorSectionSubtitle,
      sponsors[]->{
        sponsorName,
        sponsorLocation,
        sponsorDescription,
        sponsorUrl,
        sponsorLogo{
          'image': image.asset,
          alt
        }
      },
      newsSectionTitle,
      newsSectionSubtitle,
      news[]->{
        'id': _id,
        'publishedDate': _createdAt,
        title,
        description,
        featuredImage{
          'image': image.asset,
          alt
        },
        authorName,
        authorAvatar{
          'image': asset,
        },
        slug {
          current
        },
        portableTextEditor,
      }
      portableTextTest
    }`;

  try {
    return await client.fetch(query, {}, { tag: 'homepage-getPageContent', next: { revalidate: 60 } });
  } catch (error: unknown) {
    console.error('Failed to fetch page content:', error);
    throw new SanityFetchError('Failed to fetch homepage content');
  }
};
