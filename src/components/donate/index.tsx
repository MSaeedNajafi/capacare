import { PaymentHandler } from '@/components/payment';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { BankDetails, formatBankDetails } from '@/components/payment/bank-details';
import { SanityImage } from '@/components/sanity-image';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';
import { SanityImageData } from '@/lib/common-types/image';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';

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
        ></PaymentHandler>

        {/* Bank transfer details */}
        {formattedBankDetails?.length > 0 && (
          <Card className="bg-white" shadow="md">
            <CardBody className="p-4 sm:p-6">
              <Text variant="h4" className="mb-6">
                {bankTransferDetailsSectionTitle}
              </Text>

              {formattedBankDetails.map((details, index) => (
                <>
                  <BankDetails key={details.code} {...details} />
                  {index < formattedBankDetails.length - 1 && <div className="my-6 h-px" />}
                </>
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
