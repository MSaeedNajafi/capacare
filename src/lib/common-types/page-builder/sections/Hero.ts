import { CallToAction } from '@/lib/common-types/call-to-action';
import { SanityImageData } from '@/lib/common-types/image';

export type HeroSection = {
  _type: 'hero';
  _key: string;
  _ref: string;
  heroData: {
    title: string;
    slides: {
      _key: string | null;
      _type: 'heroSlide';
      title: string | null;
      toptitle: string;
      maintitle: string;
      subtitle: string;
      ctas: CallToAction[];
      image: SanityImageData;
    }[];
  };
};
