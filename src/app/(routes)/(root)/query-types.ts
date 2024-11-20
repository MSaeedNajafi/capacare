import { NewsArticle } from '@/lib/common-types/news';
import { CallToAction } from '@/lib/common-types/call-to-action';
import { SanityImageData } from '@/lib/common-types/image';

export type HomeContent = {
  title: string;
  pageBuilder: Array<HeroSection | CarouselSection | NewsSection>;
};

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

export type NewsSection = {
  _type: 'newsSection';
  _key: string;
  _ref: string;
  newsData: {
    title: string;
    subtitle: string;
    news: NewsArticle[];
  };
};
