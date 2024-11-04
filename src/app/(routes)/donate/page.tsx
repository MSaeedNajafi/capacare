import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Payment } from './payment';
import { Text } from '@/components/common/text';
import DonorboxForm from '@/app/(routes)/donate/donorbox';
import { StripePaymentForm } from '@/app/(routes)/donate/stripe';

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

const STYLES = {
  layout: {
    container: 'content-container',
    grid: 'grid grid-cols-1 gap-8 xl:grid-cols-2',
    column: {
      left: 'space-y-8 overflow-hidden',
      right: 'relative hidden h-full xl:block',
    },
  },
  card: {
    wrapper: 'border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl',
    body: 'p-4 sm:p-6',
    title: 'mb-6',
  },
  bankDetails: {
    container: 'rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4',
    header: {
      wrapper: 'mb-4 flex items-center gap-2 text-lg font-semibold',
      code: 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-500',
    },
    details: {
      wrapper: 'space-y-3',
      row: 'flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0',
      label: 'font-medium sm:w-32',
      value: 'w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono',
    },
  },
  image: {
    overlay: 'absolute inset-0 rounded-lg opacity-75 blur',
    img: 'h-full w-full rounded-lg object-cover shadow-md',
  },
};

interface BankDetailsProps extends BankLocation {}

const BankDetails = ({ code, name, details }: BankDetailsProps) => (
  <div className={STYLES.bankDetails.container}>
    <Text variant="h6" className={STYLES.bankDetails.header.wrapper}>
      <span className={STYLES.bankDetails.header.code}>{code}</span>
      {name}
    </Text>
    <div className={STYLES.bankDetails.details.wrapper}>
      {details.map(({ label, value }) => (
        <div key={label} className={STYLES.bankDetails.details.row}>
          <span className={STYLES.bankDetails.details.label}>{label}</span>
          <span className={STYLES.bankDetails.details.value}>{value}</span>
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
      <div className={STYLES.layout.container}>
        <div className={STYLES.layout.grid}>
          {/* Left Column */}
          <div className={STYLES.layout.column.left}>
            <StripePaymentForm />
            {/*<Payment />*/}
            {/*<div className="scroll- overflow-hidden">*/}
            {/*  <DonorboxForm></DonorboxForm>*/}
            {/*</div>*/}

            {/* Bank Transfer Card */}
            <Card className={STYLES.card.wrapper}>
              <CardBody className={STYLES.card.body}>
                <Text variant="h4" className={STYLES.card.title}>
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
          <div className={STYLES.layout.column.right}>
            <div className={`${STYLES.image.overlay}`}></div>
            <img src="/placeholders/hero/dummy-hero-2.jpg" alt="Medical professionals at work" className={STYLES.image.img} />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
