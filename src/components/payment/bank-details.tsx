import { BankLocationDetails } from '@/lib/common-types/bank-location-details';
import { Text } from '@/components/common/text';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';

export const formatBankDetails = (details: BankTransferDetails[]): BankLocationDetails[] => {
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

interface BankDetailsProps extends BankLocationDetails {}

export const BankDetails = ({ code, name, details }: BankDetailsProps) => (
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
