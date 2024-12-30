import { sectionColors } from '@/components/section';
import { SanityImageData } from '@/lib/common-types/image';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';

export type DonateSection = {
  _type: 'donateSection';
  _key: string;
  _ref: string;
  donateData: {
    title: string;
    subtitle: string;
    background: sectionColors;
    image: SanityImageData;
    countryPaymentMethods: CountryPaymentMethod[];
    stripeDonationCardTitle: string;
    stripeDonationButtonText: string;
    stripeDonationModalTitle: string;
    bankTransferDetailsSectionTitle: string;
    bankTransferDetails: BankTransferDetails[];
  };
};

export type PaymentMethod = {
  method: string;
  vipps_title?: string;
  vipps_message?: string;
};

export type CountryPaymentMethod = {
  _id: string;
  _type: 'countryPaymentMethod';
  previewTitle: string;
  country: {
    code: string;
  };
  additionalPaymentMethods: PaymentMethod[];
};
