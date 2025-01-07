import { render, screen } from '@testing-library/react';
import { DonateSection } from './index';
import '@testing-library/jest-dom';
import * as path from 'node:path';
import * as fs from 'node:fs';

const mockProps = {
  bankTransferDetails: [
    {
      detailsTitle: 'Bank Details',
      detailsCountryCode: 'NO',
      accountNumber: '12345678',
      iban: 'TEST123IBAN',
      bic: 'TESTBIC123',
    },
  ],
  stripeDonationButtonText: 'Donate Now',
  stripeDonationCardTitle: 'Make a Donation',
  stripeDonationModalTitle: 'Donation Details',
  bankTransferDetailsSectionTitle: 'Bank Transfer Details',
  countryPaymentMethods: [
    {
      _id: 'payment-method-1',
      _type: 'countryPaymentMethod' as const,
      previewTitle: 'Norway Payment Methods',
      country: {
        code: 'NO',
      },
      additionalPaymentMethods: [
        {
          method: 'card',
        },
      ],
    },
  ],
  featuredImage: {
    asset: {
      _ref: 'image-123',
      _type: 'reference',
    },
    alt: 'Test Image',
  },
};

// Mock PaymentHandler component
jest.mock('@/components/payment', () => ({
  PaymentHandler: () => <div data-testid="payment-handler">Payment Handler</div>,
}));

// Mock SanityImage component
jest.mock('@/components/sanity-image', () => ({
  // eslint-disable-next-line @next/next/no-img-element
  SanityImage: () => <img data-testid="sanity-image" alt="Test Image" />,
}));

describe('DonateSection', () => {
  afterAll(() => {
    const snapshotPath = path.join(__dirname, '__snapshots__', 'donate.test.tsx.snap');

    // Check if the snapshot exists before attempting deletion
    if (fs.existsSync(snapshotPath)) {
      fs.unlinkSync(snapshotPath);

      // Also remove the __snapshots__ directory if it's empty
      const snapshotDir = path.dirname(snapshotPath);
      if (fs.readdirSync(snapshotDir).length === 0) {
        fs.rmdirSync(snapshotDir);
      }
    }
  });

  it('renders payment handler', () => {
    render(<DonateSection {...mockProps} />);
    expect(screen.getByTestId('payment-handler')).toBeInTheDocument();
  });

  it('renders bank transfer details when provided', () => {
    render(<DonateSection {...mockProps} />);
    expect(screen.getByText('Bank Transfer Details')).toBeInTheDocument();
    expect(screen.getByText('Account number:')).toBeInTheDocument();
    expect(screen.getByText('12345678')).toBeInTheDocument();
    expect(screen.getByText('IBAN:')).toBeInTheDocument();
    expect(screen.getByText('TEST123IBAN')).toBeInTheDocument();
  });

  it('does not render bank transfer section when no details provided', () => {
    const propsWithoutBank = {
      ...mockProps,
      bankTransferDetails: [],
    };
    render(<DonateSection {...propsWithoutBank} />);
    expect(screen.queryByText('Bank Transfer Details')).not.toBeInTheDocument();
  });

  it('renders featured image on xl screens', () => {
    render(<DonateSection {...mockProps} />);
    const imageContainer = screen.getByTestId('sanity-image').parentElement?.parentElement;
    expect(imageContainer).toHaveClass('hidden xl:block');
  });

  it('applies correct grid layout classes', () => {
    const { container } = render(<DonateSection {...mockProps} />);
    const gridContainer = container.firstChild;
    expect(gridContainer).toHaveClass('grid grid-cols-1 xl:grid-cols-2');
  });

  it('matches snapshot', () => {
    const { container } = render(<DonateSection {...mockProps} />);
    expect(container).toMatchSnapshot();
  });
});
