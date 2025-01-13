import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import { EmbeddedStripePaymentForm } from './index';
import { getClientStripe, cleanupStripe } from '@/lib/utils/stripe/get-client-stripe';

// Mock the stripe utilities
jest.mock('@/lib/utils/stripe/get-client-stripe', () => ({
  getClientStripe: jest.fn(),
  cleanupStripe: jest.fn(),
}));

jest.mock('@nextui-org/modal', () => ({
  Modal: ({ children }: { children: React.ReactNode }) => <div data-testid="modal">{children}</div>,
  ModalContent: ({ children }: { children: React.ReactNode }) => <div data-testid="modal-content">{children}</div>,
  Card: ({ children }: { children: React.ReactNode }) => <div data-testid="card">{children}</div>,
  CardBody: ({ children }: { children: React.ReactNode }) => <div data-testid="card-body">{children}</div>,
}));

// Mock fetch for API calls
global.fetch = jest.fn();

// A mock Stripe object that satisfies the Stripe provider requirements
const mockStripe = {
  elements: jest.fn().mockReturnValue({
    create: jest.fn(),
    update: jest.fn(),
    mount: jest.fn(),
    unmount: jest.fn(),
    destroy: jest.fn(),
  }),
  initEmbeddedCheckout: jest.fn(),
  createToken: jest.fn(),
  createSource: jest.fn(),
  createPaymentMethod: jest.fn(),
  confirmCardPayment: jest.fn(),
  paymentRequest: jest.fn(),
};

describe('EmbeddedStripePaymentForm', () => {
  const originalError = console.error;
  beforeAll(() => {
    console.error = (...args) => {
      if (args[0].includes('Functions are not valid as a React child')) {
        return;
      }
      originalError.call(console, ...args);
    };
  });

  afterAll(() => {
    console.error = originalError;
  });

  // Setup default props that we'll use across multiple tests
  const defaultProps = {
    country: 'NL',
    currency: 'eur',
    predefinedAmounts: ['10', '50', '100'],
    initialPaymentType: 'one-time' as const,
    onError: jest.fn(),
  };

  // Setup before each test
  beforeEach(async () => {
    jest.clearAllMocks();
    // Mock successful Stripe initialization with our mock Stripe object
    (getClientStripe as jest.Mock).mockResolvedValue(mockStripe);

    // Mock successful API response
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ client_secret: 'test_secret' }),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering and Initial State', () => {
    it('renders all required elements with default content', async () => {
      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      await waitFor(() => {
        // Verify title is rendered
        expect(screen.getByText('Support Us')).toBeInTheDocument();

        // Verify payment type buttons
        expect(screen.getByRole('button', { name: /one-time/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /monthly/i })).toBeInTheDocument();

        // Verify predefined amount buttons
        defaultProps.predefinedAmounts.forEach((amount) => {
          expect(screen.getByRole('button', { name: new RegExp(`${amount} ${defaultProps.currency}`, 'i') })).toBeInTheDocument();
        });

        // Verify custom amount input
        expect(screen.getByPlaceholderText('Custom Amount')).toBeInTheDocument();

        // Verify proceed button
        expect(screen.getByRole('button', { name: /proceed to donate/i })).toBeInTheDocument();
      });
    });

    it('initializes with custom content when provided', async () => {
      const customContent = {
        title: 'Custom Title',
        paymentTypes: {
          oneTime: 'Single Payment',
          monthly: 'Recurring',
        },
        nextButton: 'Complete Donation',
      };

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} content={customContent} />);
      });

      await waitFor(() => {
        expect(screen.getByText('Custom Title')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /single payment/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /recurring/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /complete donation/i })).toBeInTheDocument();
      });
    });
  });

  describe('Payment Type Selection', () => {
    it('allows switching between payment types', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      const oneTimeButton = screen.getByRole('button', { name: /one-time/i });
      const monthlyButton = screen.getByRole('button', { name: /monthly/i });

      // Verify initial state
      expect(oneTimeButton).toHaveClass('border-[#D84A4A]');
      expect(monthlyButton).not.toHaveClass('border-[#D84A4A]');

      // Switch to monthly
      await act(async () => {
        await user.click(monthlyButton);
      });

      // Verify updated state
      expect(monthlyButton).toHaveClass('border-[#D84A4A]');
      expect(oneTimeButton).not.toHaveClass('border-[#D84A4A]');
    });
  });

  describe('Amount Selection', () => {
    it('handles predefined amount selection', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      const amountButton = screen.getByRole('button', { name: /50 eur/i });

      await act(async () => {
        await user.click(amountButton);
      });

      expect(amountButton).toHaveClass('border-[#D84A4A]');
    });

    it('handles custom amount input', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      const customInput = screen.getByPlaceholderText('Custom Amount');

      await act(async () => {
        await user.type(customInput, '75');
      });

      expect(customInput).toHaveValue('75');
    });

    it('validates custom amount input', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      const customInput = screen.getByPlaceholderText('Custom Amount');
      const submitButton = screen.getByRole('button', { name: /proceed to donate/i });

      await act(async () => {
        await user.type(customInput, '-50');
        await user.click(submitButton);
      });

      expect(screen.getByText('Please enter a valid amount')).toBeInTheDocument();
    });
  });

  describe('Checkout Session Creation', () => {
    it('creates checkout session successfully', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      // Wait for amount selection to be reflected in state
      // Wait for amount selection to be reflected in state
      await act(async () => {
        await user.click(screen.getByRole('button', { name: /50 eur/i }));
      });

      // Need to wait for the button to be enabled after amount selection
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /proceed to donate/i })).not.toBeDisabled();
      });

      await act(async () => {
        await user.click(screen.getByRole('button', { name: /proceed to donate/i }));
      });

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledWith('/api/donate', expect.any(Object));
      });
    });

    it('handles checkout session creation error', async () => {
      (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'));

      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      await act(async () => {
        await user.click(screen.getByRole('button', { name: /50 eur/i }));
      });

      await act(async () => {
        await user.click(screen.getByRole('button', { name: /proceed to donate/i }));
      });

      // Wait for error message to appear in DOM
      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent('API Error');
        expect(defaultProps.onError).toHaveBeenCalled();
      });
    });
  });

  describe('Cleanup', () => {
    it('cleans up Stripe on unmount', async () => {
      let unmount: () => void;
      await act(async () => {
        const { unmount: unmountFn } = render(<EmbeddedStripePaymentForm {...defaultProps} />);
        unmount = unmountFn;
      });

      await act(async () => {
        unmount();
      });

      expect(cleanupStripe).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA labels', async () => {
      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      await waitFor(() => {
        // Check payment type buttons using role
        expect(screen.getByRole('button', { name: /one-time/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /monthly/i })).toBeInTheDocument();

        // Check amount buttons using role
        expect(screen.getByRole('button', { name: /50 eur/i })).toBeInTheDocument();

        // Check custom amount input
        expect(screen.getByRole('textbox', { name: /custom amount input/i })).toBeInTheDocument();
      });
    });

    it('supports keyboard navigation', async () => {
      const user = userEvent.setup();

      await act(async () => {
        render(<EmbeddedStripePaymentForm {...defaultProps} />);
      });

      // Get all interactive elements
      const oneTimeButton = screen.getByRole('button', { name: /one-time/i });
      const monthlyButton = screen.getByRole('button', { name: /monthly/i });

      // Test keyboard navigation through major interactive elements
      await user.tab();
      expect(oneTimeButton).toHaveFocus();

      await user.tab();
      expect(monthlyButton).toHaveFocus();

      // Continue testing tab navigation through other elements
      await waitFor(() => {
        defaultProps.predefinedAmounts.forEach(async (amount) => {
          await user.tab();
          expect(screen.getByRole('button', { name: new RegExp(`${amount} ${defaultProps.currency}`, 'i') })).toHaveFocus();
        });
      });
    });
  });
});
