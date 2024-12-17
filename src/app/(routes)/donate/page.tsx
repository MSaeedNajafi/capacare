import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { EmbeddedPaymentForm } from './embedded-payment-form';
import { getPageContent } from '@/app/(routes)/donate/get-page-content/get-page-content';
import { SanityImage } from '@/components/sanity-image';
import { BankTransferDetails } from './query-types';
import { CountrySelector } from '@/components/country-selector';

interface BankDetail {
  label: string;
  value: string;
}

export interface BankLocation {
  code: string;
  name: string;
  details: BankDetail[];
}

const formatBankDetails = (details: BankTransferDetails[]): BankLocation[] => {
  return details.map((detail) => ({
    code: detail.detailsCountryCode,
    name: detail.detailsTitle,
    details: [
      ...(detail.accountNumber ? [{ label: 'Account number:', value: detail.accountNumber }] : []),
      { label: 'IBAN:', value: detail.iban },
      ...(detail.bic ? [{ label: 'BIC (Swift):', value: detail.bic }] : []),
    ].filter(Boolean),
  }));
};

interface BankDetailsProps extends BankLocation {}

const BankDetails = ({ code, name, details }: BankDetailsProps) => (
  <div className="rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4">
    <Text variant="h6" className="mb-4 flex items-center gap-2 text-lg font-semibold">
      <Text variant="span" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
        {code}
      </Text>
      {name}
    </Text>
    <div className="space-y-3">
      {details.map(({ label, value }) => (
        <div key={label} className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
          <Text variant="span" className="font-medium sm:w-32">
            {label}
          </Text>
          <Text variant="span" className="w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono">
            {value}
          </Text>
        </div>
      ))}
    </div>
  </div>
);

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
            <div className="mb-4">
              <CountrySelector locations={formattedBankDetails} />
            </div>

            <EmbeddedPaymentForm
              content={{
                nextButton: stripeDonationButtonText,
                title: stripeDonationCardTitle,
                modal: {
                  title: stripeDonationModalTitle,
                },
              }}
            />

            {/* Bank transfer details */}
            {formattedBankDetails.length > 0 && (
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
