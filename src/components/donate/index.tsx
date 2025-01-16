/**
 * DonateSection Component - A comprehensive donation page section with multiple payment options.
 * Features:
 * - Dynamic payment handler supporting multiple payment methods (Stripe, Donorbox, etc.)
 * - Country-specific payment method selection
 * - Bank transfer information display with formatting
 * - Responsive two-column layout
 * - Featured image display on larger screens
 *
 * @component
 * @param {Object} props
 * @param {BankTransferDetails[]} props.bankTransferDetails - Array of bank account details for different regions
 * @param {string} props.bankTransferDetailsSectionTitle - Heading for the bank transfer section
 * @param {SanityImageData} props.featuredImage - Sanity image data for the featured image
 * @param {CountryPaymentMethod[]} props.countryPaymentMethods - Country-specific payment method configurations
 * @param {string} props.defaultInternationalDonorboxForm - Default Donorbox form URL for international donations
 * @param {CountryDonorboxForm[]} props.countryDonorboxForms - Country-specific Donorbox form configurations
 *
 * Layout Structure:
 * - Mobile/Tablet (< xl): Single column layout
 *   - Payment handler
 *   - Bank transfer details (if available)
 *
 * - Desktop (≥ xl): Two-column layout
 *   - Left: Payment options and bank details
 *   - Right: Featured image
 *
 * Key Features:
 * - Intelligent payment method selection based on user's country
 * - Formatted bank transfer details with visual separators
 * - Responsive image handling
 * - Shadow effects for visual depth
 * - Accessibility-friendly structure
 */

import { PaymentHandler } from '@/components/payment';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { BankDetails, formatBankDetails } from '@/components/payment/bank-details/bank-details';
import { SanityImage } from '@/components/sanity-image';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';
import { SanityImageData } from '@/lib/common-types/image';
import { CountryDonorboxForm, CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import React from 'react';

interface DonateSectionProps {
  bankTransferDetails: BankTransferDetails[];
  bankTransferDetailsSectionTitle: string;
  featuredImage: SanityImageData;
  countryPaymentMethods: CountryPaymentMethod[];
  defaultInternationalDonorboxForm: string;
  countryDonorboxForms: CountryDonorboxForm[];
}

export const DonateSection = ({
  bankTransferDetails,
  bankTransferDetailsSectionTitle,
  countryPaymentMethods,
  featuredImage,
  defaultInternationalDonorboxForm,
  countryDonorboxForms,
}: DonateSectionProps) => {
  const formattedBankDetails = bankTransferDetails?.length ? formatBankDetails(bankTransferDetails) : [];

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <div className="space-y-8 rounded-md">
        <PaymentHandler
          countryPaymentsMethods={countryPaymentMethods}
          defaultInternationalDonorboxForm={defaultInternationalDonorboxForm}
          countryDonorboxForms={countryDonorboxForms}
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
