import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { HomeContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

export const getPageContent = async (): Promise<HomeContent> => {
  const query = groq`
    *[_type == 'home' && !(_id in path("drafts.**"))][0]{
      title,
      "pageBuilder": pageBuilder->.pageBuilder[]{
        _type,
        _key,
        _type == "hero" => {
          ...,
          "heroData": @->{ 
            title,
            "slides": heroSlides[]->{ 
              _key,
              _type,
              title,
              toptitle,
              maintitle,
              subtitle,
              "ctas": ctas[]{
                _key,
                label,
                href,
                buttonType
              },
              "image": image {
                "asset": image,
                "alt": alt
              }
            }
          }
        },
        _type == "carousel" => {
          ...,
          "carouselData": @->{
            title,
            "items": items[]->{ 
              _key,
              _type,
              name,
              location,
              description,
              url,
              "image": image {
                "asset": image,
                "alt": alt
              }
            }
          }
        }
      }
    }
  `;

  try {
    return await client.fetch(
      query,
      {},
      {
        tag: 'homepage-getPageContent',
        next: { revalidate: 60 },
      },
    );
  } catch (error: unknown) {
    console.error('Failed to fetch page content:', error);
    throw new SanityFetchError('Failed to fetch homepage content');
  }
};
