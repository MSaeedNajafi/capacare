import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { getPageContent } from '@/app/(routes)/donate/get-page-content/get-page-content';
import { SanityImage } from '@/components/sanity-image';
import { PaymentHandler } from '@/components/payment';
import { formatBankDetails, BankDetails } from '@/components/payment/bank-details';

const Donation = async () => {
  const result = await getPageContent();
  const {
    donateTitle,
    donateSubtitle,
    featuredImage,
    stripeDonationCardTitle,
    stripeDonationButtonText,
    stripeDonationModalTitle,
    bankTransferDetailsSectionTitle,
    bankTransferDetails,
  } = result;

  const formattedBankDetails = bankTransferDetails?.length ? formatBankDetails(bankTransferDetails) : [];

  return (
    <Section
      sectionTitleVariant="h1"
      sectionTitle={donateTitle}
      sectionSubtitle={donateSubtitle}
      isTopSection={true}
      centerText={true}
      highlightWordsFromEnd={1}
    >
      <div className="centered-header-section">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          <div className="space-y-8 rounded-md">
            <PaymentHandler
              bankDetails={formattedBankDetails}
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
                imageAsset={featuredImage.image}
                imageAlt={featuredImage.alt}
                className="h-full w-full rounded-lg object-cover shadow-md"
                height="100%"
                width="100%"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
