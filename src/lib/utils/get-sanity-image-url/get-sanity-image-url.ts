import { SanityImageType } from '@/lib/common-types/image';
import { frontendClient } from '@/lib/sanity/frontend-client';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(frontendClient);

export function getUrlForSanityImage(source: SanityImageType) {
  if (!source) return null;
  return builder.image(source);
}
