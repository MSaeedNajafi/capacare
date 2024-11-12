import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { EmbeddedPaymentForm } from './embedded-payment-form';

interface BankDetail {
  label: string;
  value: string;
}

interface BankLocation {
  code: string;
  name: string;
  details: BankDetail[];
}

const CONTENT = {
  header: {
    title: 'Make a Difference',
    subtitle: 'Support our mission to build medical capacity where it is needed most',
  },
  bankTransfer: {
    title: 'Bank transfer:',
    norway: {
      code: 'NO',
      name: 'CapaCare Norway',
      details: [
        {
          label: 'Account number:',
          value: '1503.03.69642',
        },
        {
          label: 'IBAN:',
          value: 'NO6515030369642',
        },
        {
          label: 'BIC (Swift):',
          value: 'DNBANOKXXXX',
        },
      ],
    },
    netherlands: {
      code: 'NL',
      name: 'CapaCare Netherlands',
      details: [
        {
          label: 'IBAN:',
          value: 'NL12TRIO0320099628',
        },
      ],
    },
  },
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

const Donation = () => {
  return (
    <Section
      sectionTitleVariant="h1"
      sectionTitle={CONTENT.header.title}
      sectionSubtitle={CONTENT.header.subtitle}
      isTopSection={true}
      centerText={true}
      highlightWordsFromEnd={1}
    >
      <div className="content-container">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-8 overflow-hidden">
            <EmbeddedPaymentForm />

            {/* Bank Transfer Card */}
            <Card className="border border-gray-100 bg-white">
              <CardBody className="p-4 sm:p-6">
                <Text variant="h4" className="mb-6">
                  {CONTENT.bankTransfer.title}
                </Text>

                {/* Norway Details */}
                <BankDetails {...CONTENT.bankTransfer.norway} />

                <div className="my-6 h-px"></div>

                {/* Netherlands Details */}
                <BankDetails {...CONTENT.bankTransfer.netherlands} />
              </CardBody>
            </Card>
          </div>

          {/* Right Column - Image */}
          <div className="relative hidden h-full xl:block">
            <div className="absolute inset-0 rounded-lg opacity-75 blur"></div>
            <img
              src="/placeholders/hero/dummy-hero-2.jpg"
              alt="Medical professionals at work"
              className="h-full w-full rounded-lg object-cover shadow-md"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
