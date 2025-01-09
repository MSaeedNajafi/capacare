/**
 * The BankDetails component displays banking information in a structured and accessible format.
 * It is designed to present bank account details for international transfers, showing information
 * such as account numbers, IBANs, and BIC/SWIFT codes organized by country.
 *
 * The component consists of two main parts:
 * 1. A header section that displays the country code and bank name
 * 2. A details section that shows various banking information in a definition list format
 *
 * Key features:
 * - Responsive layout that adapts to different screen sizes
 * - Accessible structure using ARIA attributes and semantic HTML
 * - Monospace formatting for banking codes to improve readability
 * - Visual hierarchy with country codes highlighted in a circular badge
 * - Flexible display of optional fields (account number, BIC) that only appear when present
 *
 * The component works in conjunction with the formatBankDetails utility function, which
 * transforms raw bank transfer details from the backend into a structured format suitable
 * for display. This separation of concerns allows the component to focus purely on
 * presentation while the data transformation logic remains independent.
 *
 * Usage example:
 * <BankDetails
 *   code="NO"
 *   name="Norway Bank"
 *   details={[
 *     { label: 'Account number:', value: '1234 5678 9012' },
 *     { label: 'IBAN:', value: 'NO12 3456 7890 1234' },
 *     { label: 'BIC (Swift):', value: 'NDEANOKK' }
 *   ]}
 * />
 */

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
  <div className="rounded-lg border-2 border-gray-200 bg-gray-50/50 p-4" role="group" aria-labelledby="bank-details-title">
    <div id="bank-details-title">
      <Text variant="h6" className="mb-4 flex items-center gap-2 text-lg font-semibold">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/10 text-primary-500"
          data-testid="country-code"
        >
          {code}
        </span>
        {name}
      </Text>
    </div>
    <dl className="space-y-3">
      {details.map(({ label, value }) => (
        <div key={label} className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:gap-3 sm:space-y-0">
          <dt className="font-medium sm:w-32">{label}</dt>
          <dd className="w-full overflow-x-auto rounded-md bg-white px-3 py-2 font-mono">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);
