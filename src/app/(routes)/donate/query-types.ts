import { SanityImageType } from '@/lib/common-types/image';

export type DonatePageContent = {
  donateTitle: string;
  donateSubtitle: string;
  stripeDonationCardTitle: string;
  stripeDonationButtonText: string;
  stripeDonationModalTitle: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
};
