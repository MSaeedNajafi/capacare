import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { act } from '@testing-library/react';
import { PaymentHandler } from './index';
import { useCookieConsent } from '@/hooks/use-cookie-consent';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';

// Mock the hooks and components
jest.mock('@/hooks/use-cookie-consent');
jest.mock('@/components/country-selector', () => ({
  CountrySelector: ({ onCountryChange, initialCountry }: { onCountryChange: (value: string) => void; initialCountry: string }) => (
    <select data-testid="country-selector" onChange={(e) => onCountryChange(e.target.value)} value={initialCountry}>
      <option value="NO">Norway</option>
      <option value="SE">Sweden</option>
      <option value="US">United States</option>
    </select>
  ),
}));

// Mock child components
jest.mock('@/components/loading-spinner/loading-spinner', () => ({
  LoadingSpinner: () => <div data-testid="loading-spinner">Loading...</div>,
}));

jest.mock('@/components/payment/embedded-payment-form', () => ({
  EmbeddedStripePaymentForm: () => <div data-testid="stripe-payment">Stripe Payment Form</div>,
}));

jest.mock('@/components/payment/embedded-vipps-payment', () => ({
  EmbeddedVippsPayment: () => <div data-testid="vipps-payment">Vipps Payment Form</div>,
}));

jest.mock('@/components/payment/embedded-donorbox-payment', () => ({
  EmbeddedDonorboxPayment: (props: { formId: string }) => (
    <div data-testid="donorbox-payment" data-form-id={props.formId}>
      Donorbox Payment Form
    </div>
  ),
}));

jest.mock('@/components/payment/embedded-payment-form/stripe-consent-placeholder', () => ({
  StripeConsentPlaceholder: () => <div data-testid="stripe-consent-placeholder">Please accept cookies</div>,
}));

describe('PaymentHandler', () => {
  // Test data setup with proper typing
  const mockContent = {
    nextButton: 'Continue',
    title: 'Payment',
    modal: {
      title: 'Payment Options',
    },
  };

  const mockCountryPaymentMethods: CountryPaymentMethod[] = [
    {
      _id: '1',
      _type: 'countryPaymentMethod',
      previewTitle: 'Norway Payment Methods',
      country: { code: 'NO' },
      additionalPaymentMethods: [
        {
          method: 'vipps',
          vipps_title: 'Pay with Vipps',
          vipps_message: 'Fast and secure payment with Vipps',
        },
        {
          method: 'stripe',
          stripe_donation_card_title: 'Pay with Card',
          stripe_donation_button_text: 'Continue to payment',
          stripe_donation_modal_title: 'Card Payment',
        },
      ],
    },
    {
      _id: '2',
      _type: 'countryPaymentMethod',
      previewTitle: 'US Payment Methods',
      country: { code: 'US' },
      additionalPaymentMethods: [
        {
          method: 'stripe',
          stripe_donation_card_title: 'Pay with Paypal',
          stripe_donation_button_text: 'Continue to payment',
          stripe_donation_modal_title: 'Card Payment',
        },
      ],
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ country: 'NO' }),
      }),
    );
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { payment: true },
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('renders country selector and Donorbox as default payment method', async () => {
    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    expect(screen.getByTestId('country-selector')).toBeInTheDocument();
    expect(screen.getByTestId('donorbox-payment')).toBeInTheDocument();
  });

  test('switches between payment methods when tabs are clicked', async () => {
    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    // Switch to Stripe
    await act(async () => {
      fireEvent.click(screen.getByText('Stripe'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('stripe-payment')).toBeInTheDocument();
    });

    // Switch to Vipps
    await act(async () => {
      fireEvent.click(screen.getByText('Vipps'));
    });
    await waitFor(() => {
      expect(screen.getByTestId('vipps-payment')).toBeInTheDocument();
    });
  });

  test('shows stripe consent placeholder when consent is not given', async () => {
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { payment: false },
    });

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    // Click Stripe tab first
    await act(async () => {
      fireEvent.click(screen.getByText('Stripe'));
    });

    await waitFor(() => {
      expect(screen.getByTestId('stripe-consent-placeholder')).toBeInTheDocument();
    });
  });

  test('shows loading spinner while checking consent', async () => {
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: true,
      consentStatus: { payment: false },
    });

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  test('handles geolocation API error gracefully', async () => {
    global.fetch = jest.fn().mockImplementation(() => Promise.reject(new Error('Failed to fetch')));

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    await waitFor(() => {
      const countrySelector = screen.getByTestId('country-selector');
      expect(countrySelector).toHaveValue('NO');
    });
  });
});
