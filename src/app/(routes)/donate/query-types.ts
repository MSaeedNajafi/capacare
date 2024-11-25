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
  bankTransferDetailsSectionTitle: string;
  bankTransferDetails: BankTransferDetails[];
};

export type BankTransferDetails = {
  detailsTitle: string;
  detailsCountryCode: string;
  accountNumber: string;
  iban: string;
  bic: string;
};
