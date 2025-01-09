import { render, screen, fireEvent } from '@testing-library/react';
import { EmbeddedDonorboxPayment } from './index';
import { ReactNode } from 'react';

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

// Mock the donorbox form components
jest.mock('@/components/payment/donorbox/donorbox-form', () => ({
  InternationalDonorboxForm: jest.fn(() => <div data-testid="international-form">International Form</div>),
  NLDonorboxForm: jest.fn(() => <div data-testid="nl-form">NL Form</div>),
}));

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

describe('EmbeddedDonorboxPayment', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders initial card with donate button', () => {
    render(<EmbeddedDonorboxPayment />);

    expect(screen.getByText('Donate with Donorbox')).toBeInTheDocument();
    expect(screen.getByText('Click the button below to make a donation through Donorbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Donate Now' })).toBeInTheDocument();
  });

  it('shows modal when donate button is clicked', () => {
    render(<EmbeddedDonorboxPayment />);

    const donateButton = screen.getByRole('button', { name: 'Donate Now' });
    fireEvent.click(donateButton);

    expect(screen.getByTestId('modal')).toBeInTheDocument();
    expect(screen.getByText('Make a Donation')).toBeInTheDocument();
  });

  it('closes modal when cancel button is clicked', () => {
    render(<EmbeddedDonorboxPayment />);

    // Open modal
    fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
    expect(screen.getByTestId('modal')).toBeInTheDocument();

    // Close modal
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument();
  });

  describe('DonorboxFormSelector', () => {
    it('renders International form by default', () => {
      render(<EmbeddedDonorboxPayment />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      expect(screen.getByTestId('international-form')).toBeInTheDocument();
    });

    it('renders NL form for Netherlands', () => {
      render(<EmbeddedDonorboxPayment country="NL" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      expect(screen.getByTestId('nl-form')).toBeInTheDocument();
    });

    it('renders International form for unknown country codes', () => {
      render(<EmbeddedDonorboxPayment country="XX" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      expect(screen.getByTestId('international-form')).toBeInTheDocument();
    });

    it('handles lowercase country codes', () => {
      render(<EmbeddedDonorboxPayment country="nl" />);

      fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));
      expect(screen.getByTestId('nl-form')).toBeInTheDocument();
    });
  });

  it('renders modal with correct structure', () => {
    render(<EmbeddedDonorboxPayment />);

    fireEvent.click(screen.getByRole('button', { name: 'Donate Now' }));

    expect(screen.getByTestId('modal-header')).toBeInTheDocument();
    expect(screen.getByTestId('modal-body')).toBeInTheDocument();
    expect(screen.getByTestId('modal-footer')).toBeInTheDocument();
  });
});
