import { groq } from 'next-sanity';

export const donateFragment = groq`
  "donateData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    stripeDonationCardTitle,
    stripeDonationButtonText,
    stripeDonationModalTitle,
    "image": image {
      "asset": image,
      "alt": alt
    },
    "countryPaymentMethods": countryPaymentMethods[]->{
      _id,
      _type,
      previewTitle,
      country{
        code
      },
      "additionalPaymentMethods": additionalPaymentMethods[]{
        method,
        vipps_title,
        vipps_message
      }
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
