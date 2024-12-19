import { SanityImageData } from '@/lib/common-types/image';

export interface CarouselItem {
  name: string;
  location: string;
  description: string;
  url: string;
  image: SanityImageData;
}
