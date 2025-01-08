import { render, screen } from '@testing-library/react';
import { BankDetails, formatBankDetails } from './bank-details';
import { BankTransferDetails } from '@/lib/common-types/page-builder/bank-transfer-detail';
import '@testing-library/jest-dom';

const mockBankTransferDetails: BankTransferDetails[] = [
  {
    detailsTitle: 'Norway Bank',
    detailsCountryCode: 'NO',
    accountNumber: '1234 5678 9012',
    iban: 'NO12 3456 7890 1234',
    bic: 'NDEANOKK',
  },
  {
    detailsTitle: 'Sweden Bank',
    detailsCountryCode: 'SE',
    accountNumber: '',
    iban: 'SE12 3456 7890 1234',
    bic: '',
  },
];

describe('formatBankDetails', () => {
  test('correctly formats complete bank details', () => {
    const result = formatBankDetails([mockBankTransferDetails[0]]);

    expect(result[0]).toEqual({
      code: 'NO',
      name: 'Norway Bank',
      details: [
        { label: 'Account number:', value: '1234 5678 9012' },
        { label: 'IBAN:', value: 'NO12 3456 7890 1234' },
        { label: 'BIC (Swift):', value: 'NDEANOKK' },
      ],
    });
  });

  test('handles empty optional fields correctly', () => {
    const result = formatBankDetails([mockBankTransferDetails[1]]);

    expect(result[0]).toEqual({
      code: 'SE',
      name: 'Sweden Bank',
      details: [{ label: 'IBAN:', value: 'SE12 3456 7890 1234' }],
    });
  });

  test('processes multiple bank details correctly', () => {
    const result = formatBankDetails(mockBankTransferDetails);

    expect(result).toHaveLength(2);
    expect(result[0].code).toBe('NO');
    expect(result[1].code).toBe('SE');
  });

  test('filters out empty strings from details array', () => {
    const testDetails: BankTransferDetails = {
      detailsTitle: 'Test Bank',
      detailsCountryCode: 'TEST',
      accountNumber: '',
      iban: 'TEST123',
      bic: '',
    };

    const result = formatBankDetails([testDetails]);
    expect(result[0].details).toHaveLength(1);
    expect(result[0].details[0].label).toBe('IBAN:');
  });
});

describe('BankDetails Component', () => {
  const mockFormattedDetails = {
    code: 'NO',
    name: 'Norway Bank',
    details: [
      { label: 'Account number:', value: '1234 5678 9012' },
      { label: 'IBAN:', value: 'NO12 3456 7890 1234' },
      { label: 'BIC (Swift):', value: 'NDEANOKK' },
    ],
  };

  test('renders all bank details correctly', () => {
    render(<BankDetails {...mockFormattedDetails} />);

    // Check the overall container
    const container = screen.getByRole('group', { name: /norway bank/i });
    expect(container).toBeInTheDocument();

    // Check if the title contains both the country code and bank name
    const countryCode = screen.getByTestId('country-code');
    expect(countryCode).toHaveTextContent('NO');

    const bankName = screen.getByText('Norway Bank');
    expect(bankName).toBeInTheDocument();

    // Verify all banking details are present
    mockFormattedDetails.details.forEach(({ label, value }) => {
      const labelElement = screen.getByText(label);
      const valueElement = screen.getByText(value);

      expect(labelElement).toBeInTheDocument();
      expect(valueElement).toBeInTheDocument();
    });
  });
});
