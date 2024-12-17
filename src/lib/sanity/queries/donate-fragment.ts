import { groq } from 'next-sanity';

export const donateFragment = groq`
  "donateData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    paymentMethods,
    stripeDonationCardTitle,
    stripeDonationButtonText,
    stripeDonationModalTitle,
    "image": image {
      "asset": image,
      "alt": alt
    },
    bankTransferDetailsSectionTitle,
    bankTransferDetails[]->{
      detailsTitle,
      detailsCountryCode,
      accountNumber,
      iban,
      bic
    },
  }
`;
