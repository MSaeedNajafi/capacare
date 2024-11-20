import { SanityImageData } from '@/lib/common-types/image';

export type CarouselSection = {
  _type: 'carousel';
  _key: string;
  _ref: string;
  carouselData: {
    title: string;
    subtitle: string;
    items: {
      _key: string | null;
      _type: 'carouselItem';
      name: string;
      location: string;
      description: string;
      url: string;
      image: SanityImageData;
    }[];
  };
};
