import { PortableTextBlock } from '@portabletext/react';
import { NewsArticle } from '@/lib/common-types/news';

export type HomepageContent = {
  heroSection: {
    heroSectionSlides: {
      topTitle: string;
      mainTitle: string;
      subTitle: string;
      heroCtas: {
        label: string;
        href: string;
        buttonType: string;
      }[];
      heroImage: {
        image: string;
        alt: string;
      };
    }[];
  };
  sponsorSectionTitle: string;
  sponsorSectionSubtitle: string;
  sponsors: {
    sponsorName: string;
    sponsorLocation: string;
    sponsorDescription: string;
    sponsorUrl: string;
    sponsorLogo: {
      image: {
        _ref: string;
        _type: string;
      };
      alt: string;
    };
  }[];
  newsSectionTitle: string;
  newsSectionSubtitle: string;
  news: NewsArticle[];
  // TODO: Remove eventually, left here for testing purposes.
  portableTextTest: PortableTextBlock[];
};
