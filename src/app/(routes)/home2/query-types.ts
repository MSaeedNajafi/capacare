import { PortableTextBlock } from '@portabletext/react';
import { NewsArticle } from '@/lib/common-types/news';
import { CallToAction } from '@/lib/common-types/call-to-action';
import { SanityImageType } from '@/lib/common-types/image';

export type HomepageContent = {
  hero: {
    heroSlides: {
      toptitle: string;
      maintitle: string;
      subtitle: string;
      heroCtas: CallToAction[];
      heroImage: {
        image: SanityImageType;
        alt: string;
      };
    }[];
  };
  // sponsorSectionTitle: string;
  // sponsorSectionSubtitle: string;
  // sponsors: {
  //   sponsorName: string;
  //   sponsorLocation: string;
  //   sponsorDescription: string;
  //   sponsorUrl: string;
  //   sponsorLogo: {
  //     image: {
  //       _ref: string;
  //       _type: string;
  //     };
  //     alt: string;
  //   };
  // }[];
  // newsSectionTitle: string;
  // newsSectionSubtitle: string;
  // news: NewsArticle[];
  // // TODO: Remove eventually, left here for testing purposes.
  // portableTextTest: PortableTextBlock[];
};
