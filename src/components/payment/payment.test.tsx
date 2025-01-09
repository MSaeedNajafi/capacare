import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { act } from '@testing-library/react';
import { PaymentHandler } from './index';
import { useCookieConsent } from '@/hooks/use-cookie-consent';
import { CountryPaymentMethod, PaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';

// Mock the hooks and components
jest.mock('@/hooks/use-cookie-consent');
jest.mock('@/components/country-selector', () => ({
  CountrySelector: ({ onCountryChange, initialCountry }: { onCountryChange: (value: string) => void; initialCountry: string }) => (
    <select data-testid="country-selector" onChange={(e) => onCountryChange(e.target.value)} value={initialCountry}>
      <option value="NO">Norway</option>
      <option value="SE">Sweden</option>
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
      ],
    },
  ];

  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();

    // Provide a properly typed mock implementation for fetch
    global.fetch = jest.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ country: 'NO' }),
      }),
    );

    // Default cookie consent mock
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { payment: true },
    });
  });

  test('renders country selector and default payment method', async () => {
    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    // Verify the initial render state
    expect(screen.getByTestId('country-selector')).toBeInTheDocument();

    // Wait for the component to finish loading and show the payment form
    await waitFor(() => {
      expect(screen.getByTestId('stripe-payment')).toBeInTheDocument();
    });
  });

  test('switches payment methods when tab is clicked', async () => {
    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    // Wait for payment tabs to be available
    await waitFor(() => {
      expect(screen.getByText('Vipps')).toBeInTheDocument();
    });

    // Simulate user clicking the Vipps payment tab
    await act(async () => {
      fireEvent.click(screen.getByText('Vipps'));
    });

    // Verify the payment method has changed
    await waitFor(() => {
      expect(screen.getByTestId('vipps-payment')).toBeInTheDocument();
    });
  });

  test('shows loading spinner while checking consent', async () => {
    // Mock the consent checking state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: true,
      consentStatus: { payment: false },
    });

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  test('shows stripe consent placeholder when consent is not given', async () => {
    // Mock the consent not given state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { payment: false },
    });

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    await waitFor(() => {
      expect(screen.getByTestId('stripe-consent-placeholder')).toBeInTheDocument();
    });
  });

  test('handles geolocation API error gracefully', async () => {
    // Mock a failed geolocation API response
    global.fetch = jest.fn().mockImplementation(() => Promise.reject(new Error('Failed to fetch')));

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={mockCountryPaymentMethods} content={mockContent} />);
    });

    // Verify the fallback country is set correctly
    await waitFor(() => {
      const countrySelector = screen.getByTestId('country-selector');
      expect(countrySelector).toHaveValue('NO');
    });
  });

  test('updates available payment methods when country changes', async () => {
    // Create mock data for multiple countries
    const multiCountryMethods: CountryPaymentMethod[] = [
      {
        _id: '2',
        _type: 'countryPaymentMethod',
        previewTitle: 'Sweden Payment Methods',
        country: { code: 'SE' },
        additionalPaymentMethods: [
          {
            method: 'vipps',
            vipps_title: 'Pay with Vipps',
            vipps_message: 'Fast and secure payment with Vipps',
          },
        ],
      },
    ];

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={multiCountryMethods} content={mockContent} />);
    });

    const countrySelector = screen.getByTestId('country-selector');

    // Simulate changing the country
    await act(async () => {
      fireEvent.change(countrySelector, { target: { value: 'SE' } });
    });

    // Verify the payment methods update accordingly
    await waitFor(() => {
      expect(screen.getByText('Vipps')).toBeInTheDocument();
    });
  });

  test('handles non-standard payment methods gracefully', async () => {
    // Create mock data with an invalid payment method
    const invalidMethodCountry: CountryPaymentMethod[] = [
      {
        _id: '3',
        _type: 'countryPaymentMethod',
        previewTitle: 'Test Country',
        country: { code: 'TEST' },
        additionalPaymentMethods: [
          {
            method: 'invalid_method', // Invalid payment method
            vipps_title: 'Invalid Method',
            vipps_message: 'This should be handled gracefully',
          },
        ],
      },
    ];

    await act(async () => {
      render(<PaymentHandler countryPaymentsMethods={invalidMethodCountry} content={mockContent} />);
    });

    // Verify that Stripe (default method) is still available
    await waitFor(() => {
      expect(screen.getByTestId('stripe-payment')).toBeInTheDocument();
    });
  });
});
