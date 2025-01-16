import { render, screen, fireEvent } from '@testing-library/react';
import { EmbeddedDonorboxPayment } from './index';
import { ReactNode } from 'react';
import { CountryDonorboxForm } from '@/lib/common-types/page-builder/sections/Donation';

// Mock the DonorboxForm component
jest.mock('@/components/payment/donorbox/donorbox-form', () => ({
  DonorboxForm: jest.fn(({ formUrl }) => (
    <div data-testid="donorbox-form" data-form-url={formUrl}>
      Donorbox Form
    </div>
  )),
}));

interface MockComponentProps {
  children?: ReactNode;
  [key: string]: any;
}

interface MockModalProps extends MockComponentProps {
  isOpen?: boolean;
  onClose?: () => void;
  scrollBehavior?: string;
  classNames?: any;
}

// Mock NextUI components
jest.mock('@nextui-org/react', () => ({
  Card: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="card" {...props}>
      {children}
    </div>
  ),
  CardBody: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="card-body" {...props}>
      {children}
    </div>
  ),
  Modal: ({ children, isOpen, onClose, scrollBehavior, classNames, ...props }: MockModalProps) =>
    isOpen ? (
      <div data-testid="modal" {...props}>
        {children}
      </div>
    ) : null,
  ModalContent: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="modal-content" {...props}>
      {children}
    </div>
  ),
  ModalHeader: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="modal-header" {...props}>
      {children}
    </div>
  ),
  ModalBody: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="modal-body" {...props}>
      {children}
    </div>
  ),
  ModalFooter: ({ children, ...props }: MockComponentProps) => (
    <div data-testid="modal-footer" {...props}>
      {children}
    </div>
  ),
}));

const mockCountryDonorboxForms: CountryDonorboxForm[] = [
  {
    _id: '1',
    _type: 'countryDonorboxForm',
    country: {
      code: 'NO',
    },
    donorboxUrl: 'https://donorbox.org/embed/test_norway',
  },
  {
    _id: '2',
    _type: 'countryDonorboxForm',
    country: {
      code: 'NL',
    },
    donorboxUrl: 'https://donorbox.org/embed/test_netherlands',
  },
];

const mockDefaultInternationalDonorboxForm = 'https://donorbox.org/embed/test_international';

describe('EmbeddedDonorboxPayment', () => {
  const defaultProps = {
    defaultInternationalDonorboxForm: mockDefaultInternationalDonorboxForm,
    countryDonorboxForms: mockCountryDonorboxForms,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders initial card with donate button', () => {
    render(<EmbeddedDonorboxPayment {...defaultProps} />);

    expect(screen.getByText('Donate with Donorbox')).toBeInTheDocument();
    expect(screen.getByText('Click the button below to make a donation through Donorbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Donate Now' })).toBeInTheDocument();
  });

  it('shows modal when donate button is clicked', () => {
    render(<EmbeddedDonorboxPayment {...defaultProps} />);

    const donateButton = screen.getByRole('button', { name: 'Donate Now' });
    fireEvent.click(donateButton);

    expect(screen.getByTestId('modal')).toBeInTheDocument();
    expect(screen.getByText('Make a Donation')).toBeInTheDocument();
  });

  it('closes modal when cancel button is clicked', () => {
    render(<EmbeddedDonorboxPayment {...defaultProps} />);

    // Open modal
    fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
    expect(screen.getByTestId('modal')).toBeInTheDocument();

    // Close modal
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument();
  });

  describe('Form URL Selection', () => {
    it('uses default international form when no country is provided', () => {
      render(<EmbeddedDonorboxPayment {...defaultProps} />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      const form = screen.getByTestId('donorbox-form');
      expect(form.getAttribute('data-form-url')).toBe(mockDefaultInternationalDonorboxForm);
    });

    it('uses country-specific form when country matches', () => {
      render(<EmbeddedDonorboxPayment {...defaultProps} country="NO" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      const form = screen.getByTestId('donorbox-form');
      expect(form.getAttribute('data-form-url')).toBe('https://donorbox.org/embed/test_norway');
    });

    it('uses default form when country does not match any specific form', () => {
      render(<EmbeddedDonorboxPayment {...defaultProps} country="US" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      const form = screen.getByTestId('donorbox-form');
      expect(form.getAttribute('data-form-url')).toBe(mockDefaultInternationalDonorboxForm);
    });

    it('handles case-insensitive country codes', () => {
      render(<EmbeddedDonorboxPayment {...defaultProps} country="nl" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      const form = screen.getByTestId('donorbox-form');
      expect(form.getAttribute('data-form-url')).toBe('https://donorbox.org/embed/test_netherlands');
    });
  });

  it('renders modal with correct structure', () => {
    render(<EmbeddedDonorboxPayment {...defaultProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));

    expect(screen.getByTestId('modal-header')).toBeInTheDocument();
    expect(screen.getByTestId('modal-body')).toBeInTheDocument();
    expect(screen.getByTestId('modal-footer')).toBeInTheDocument();
  });
});
