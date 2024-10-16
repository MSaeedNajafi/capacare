import { groq } from 'next-sanity';
import { client } from '@/lib/sanity/client';
import { GalleryContent } from '../query-types';
import { SanityFetchError } from '@/lib/common-types/fetch-error';

// TODO:AP - Consider extracting query to a queries.ts file.
// TODO:AP - Look into typeGen for Sanity.
export const getPageContent = async (): Promise<GalleryContent> => {
  // *[_type == 'gallery' && !(_id in path('drafts.**'))][0]{
  const query = groq`
    *[_type == 'gallery' && !(_id in path('drafts.**'))][0]{
      _id,
      _type,
      galleryTitle,
      gallerySubtitle,
      galleryItems[]->{
        _id,
        _type,
        imageTitle,
        imageDescription,
        imageMedia
      }
    }
  `;

  try {
    return await client.fetch(query, {}, { tag: 'gallery-getPageContent', next: { revalidate: 60 } });
  } catch (error: unknown) {
    console.error('Failed to fetch page content:', error);
    throw new SanityFetchError('Failed to fetch gallery content');
  }
};
