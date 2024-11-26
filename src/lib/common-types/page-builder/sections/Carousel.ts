import { SanityImageData } from '@/lib/common-types/image';
import { sectionColors } from '@/components/section';

export type CarouselSection = {
  _type: 'carousel';
  _key: string;
  _ref: string;
  carouselData: {
    title: string;
    subtitle: string;
    background: sectionColors;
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
