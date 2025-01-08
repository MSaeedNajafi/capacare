/**
 * A donation section component that renders payment options and bank transfer details.
 * Features a Stripe payment handler and optional bank transfer information in a two-column layout.
 * The right column displays a featured image on larger screens.
 *
 * @component
 * @param {Object} props
 * @param {BankTransferDetails[]} props.bankTransferDetails - Array of bank transfer information
 * @param {string} props.stripeDonationButtonText - Text for the Stripe donation button
 * @param {string} props.stripeDonationCardTitle - Title for the Stripe donation card
 * @param {string} props.stripeDonationModalTitle - Title for the Stripe donation modal
 * @param {string} props.bankTransferDetailsSectionTitle - Title for bank transfer section
 * @param {SanityImageData} props.featuredImage - Featured image data from Sanity
 * @param {CountryPaymentMethod[]} props.countryPaymentMethods - Available payment methods by country
 */

import { PaymentHandler } from '@/components/payment';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { BankDetails, formatBankDetails } from '@/components/payment/bank-details/bank-details';
import { SanityImage } from '@/components/sanity-image';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';
import { SanityImageData } from '@/lib/common-types/image';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import React from 'react';

interface DonateSectionProps {
  bankTransferDetails: BankTransferDetails[];
  stripeDonationButtonText: string;
  stripeDonationCardTitle: string;
  stripeDonationModalTitle: string;
  bankTransferDetailsSectionTitle: string;
  featuredImage: SanityImageData;
  countryPaymentMethods: CountryPaymentMethod[];
}

export const DonateSection = ({
  bankTransferDetails,
  stripeDonationButtonText,
  stripeDonationCardTitle,
  stripeDonationModalTitle,
  bankTransferDetailsSectionTitle,
  countryPaymentMethods,
  featuredImage,
}: DonateSectionProps) => {
  const formattedBankDetails = bankTransferDetails?.length ? formatBankDetails(bankTransferDetails) : [];

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <div className="space-y-8 rounded-md">
        <PaymentHandler
          countryPaymentsMethods={countryPaymentMethods}
          content={{
            nextButton: stripeDonationButtonText,
            title: stripeDonationCardTitle,
            modal: {
              title: stripeDonationModalTitle,
            },
          }}
        />

        {/* Bank transfer details */}
        {formattedBankDetails?.length > 0 && (
          <Card className="bg-white" shadow="md">
            <CardBody className="p-4 sm:p-6">
              <Text variant="h4" className="mb-6">
                {bankTransferDetailsSectionTitle}
              </Text>

              {formattedBankDetails.map((details, index) => (
                <React.Fragment key={index}>
                  <BankDetails key={details.code} {...details} />
                  {index < formattedBankDetails.length - 1 && <div className="my-6 h-px" />}
                </React.Fragment>
              ))}
            </CardBody>
          </Card>
        )}
      </div>

      <div className="relative hidden h-full xl:block">
        <div className="absolute inset-0">
          <SanityImage
            imageAsset={featuredImage.asset}
            imageAlt={featuredImage.alt}
            className="h-full w-full rounded-lg object-cover shadow-md"
            height="100%"
            width="100%"
          />
        </div>
      </div>
    </div>
  );
};
