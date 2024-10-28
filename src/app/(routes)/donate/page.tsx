import { Section } from '@/components/section';
import { Card, CardBody } from '@nextui-org/react';
import { Payment } from './payment';

interface BankDetail {
  label: string;
  value: string;
}

interface BankLocation {
  code: string;
  name: string;
  details: BankDetail[];
}

interface Content {
  header: {
    title: {
      prefix: string;
      highlight: string;
    };
    subtitle: string;
  };
  bankTransfer: {
    title: string;
    norway: BankLocation;
    netherlands: BankLocation;
  };
}

interface Styles {
  colors: {
    primary: string;
    accent: string;
  };
  gradients: {
    separator: string;
    overlay: string;
  };
}

const CONTENT: Content = {
  header: {
    title: {
      prefix: 'Make a',
      highlight: 'Difference',
    },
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

const STYLES: Styles = {
  colors: {
    primary: '#0B1F3A',
    accent: '#D84A4A',
  },
  gradients: {
    separator: 'bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-transparent',
    overlay: 'bg-gradient-to-r from-[#D84A4A]/20 via-[#0B1F3A]/20 to-[#0B1F3A]/20',
  },
};

interface BankDetailsProps extends BankLocation {}

const BankDetails = ({ code, name, details }: BankDetailsProps) => (
  <div className="rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4">
    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold" style={{ color: STYLES.colors.primary }}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D84A4A]/10 text-[#D84A4A]">{code}</span>
      {name}
    </h3>
    <div className="space-y-3 text-sm text-gray-600 sm:text-base">
      {details.map(({ label, value }) => (
        <div key={label} className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
          <span className="font-medium sm:w-32">{label}</span>
          <span className="w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono">{value}</span>
        </div>
      ))}
    </div>
  </div>
);

const Donation = () => {
  return (
    <Section verticalPadding={false}>
      <div className="min-h-screen bg-white pb-16 lg:pt-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-5xl font-bold" style={{ color: STYLES.colors.primary }}>
            {CONTENT.header.title.prefix} <span style={{ color: STYLES.colors.accent }}>{CONTENT.header.title.highlight}</span>
          </h1>
          <p className="text-gray-600">{CONTENT.header.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-8">
            <Payment />

            {/* Bank Transfer Card */}
            <Card className="border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardBody className="p-4 sm:p-6">
                <h2 className="mb-6 text-2xl font-bold" style={{ color: STYLES.colors.primary }}>
                  {CONTENT.bankTransfer.title}
                </h2>

                {/* Norway Details */}
                <BankDetails {...CONTENT.bankTransfer.norway} />

                <div className={`my-6 h-px ${STYLES.gradients.separator}`}></div>

                {/* Netherlands Details */}
                <BankDetails {...CONTENT.bankTransfer.netherlands} />
              </CardBody>
            </Card>
          </div>

          {/* Right Column - Image */}
          <div className="relative hidden h-full xl:block">
            <div className={`absolute inset-0 rounded-lg ${STYLES.gradients.overlay} opacity-75 blur`}></div>
            <img
              src="/placeholders/hero/dummy-hero-1.jpg"
              alt="Medical professionals at work"
              className="h-full w-full rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
