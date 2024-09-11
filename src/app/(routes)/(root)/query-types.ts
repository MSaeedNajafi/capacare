import { PortableTextBlock } from '@portabletext/react';

export type HomepageContent = {
  heroSection: {
    heroSectionSlides: {
      title: string;
      subtitle: string;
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
  sponsors: {
    sponsorName: string;
    sponsorDescription: string;
    sponsorUrl: string;
    sponsorLogo: {
      image: string;
      alt: string;
    };
  }[];
  portableTextTest: PortableTextBlock[];
};
