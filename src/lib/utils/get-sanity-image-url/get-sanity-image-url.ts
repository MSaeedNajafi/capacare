import { SanityImageType } from '@/lib/common-types/image';
import { client } from '@/lib/sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(client);

export function getUrlForSanityImage(source: SanityImageType) {
  if (!source) return null;
  return builder.image(source);
}
