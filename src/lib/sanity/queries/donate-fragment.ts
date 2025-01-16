import { groq } from 'next-sanity';

export const donateFragment = groq`
  "donateData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    "image": image {
      "asset": image,
      "alt": alt
    },
    "countryPaymentMethods": countryPaymentMethods[]->{
      _id,
      _type,
      country{
        code
      },
      "additionalPaymentMethods": additionalPaymentMethods[]{
        method,
        // Stripe-specific fields
        stripe_donation_card_title,
        stripe_donation_button_text,
        stripe_donation_modal_title,
        // Vipps-specific fields
        vipps_title,
        vipps_message
      }
    },
    defaultInternationalDonorboxForm,
    "countryDonorboxForms": countryDonorboxForms[]->{
      _id,
      _type,
      country{
        code
      },
      donorboxUrl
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
