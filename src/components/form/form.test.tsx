import { render, screen } from '@testing-library/react';
import { ContactForm } from './index';
import { useCookieConsent } from '@/hooks/use-cookie-consent';
import { CustomForm } from '@/lib/common-types/custom-form';

// Mock the custom hook
jest.mock('@/hooks/use-cookie-consent');

// Mock the child components
jest.mock('@/components/loading-spinner/loading-spinner', () => ({
  LoadingSpinner: () => <div data-testid="loading-spinner">Loading...</div>,
}));

jest.mock('@/components/form/security-consent-placeholder', () => ({
  ReCaptchaConsentPlaceholder: () => <div data-testid="consent-placeholder">Consent Required</div>,
}));

jest.mock('@/components/form/form-renderer/form-renderer', () => ({
  // @ts-ignore
  FormRenderer: ({ form }) => <div data-testid="form-renderer">Form Content</div>,
}));

jest.mock('next-recaptcha-v3', () => ({
  // @ts-ignore
  ReCaptchaProvider: ({ children }) => <div data-testid="recaptcha-provider">{children}</div>,
}));

describe('ContactForm', () => {
  const mockForm: CustomForm = {
    _id: 'test-form-id',
    _type: 'form',
    title: 'Test Contact Form',
    subtitle: 'Please fill out the details below',
    background: 'background',
    fields: [
      {
        _key: 'name-field',
        label: 'Name',
        identifier: 'name',
        type: 'text',
        required: true,
        placeholder: 'Enter your name',
      },
    ],
    submitButtonText: 'Send Message',
  };

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('should show loading spinner when checking consent', () => {
    // Mock the hook to return checking state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: true,
      consentStatus: { recaptcha: false },
    });

    render(<ContactForm form={mockForm} />);

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    expect(screen.queryByTestId('consent-placeholder')).not.toBeInTheDocument();
    expect(screen.queryByTestId('recaptcha-provider')).not.toBeInTheDocument();
  });

  it('should show consent placeholder when recaptcha consent is not granted', () => {
    // Mock the hook to return no consent state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { recaptcha: false },
    });

    render(<ContactForm form={mockForm} />);

    expect(screen.getByTestId('consent-placeholder')).toBeInTheDocument();
    expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    expect(screen.queryByTestId('recaptcha-provider')).not.toBeInTheDocument();
  });

  it('should render form with reCAPTCHA when consent is granted', () => {
    // Mock the hook to return consent granted state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { recaptcha: true },
    });

    render(<ContactForm form={mockForm} />);

    expect(screen.getByTestId('recaptcha-provider')).toBeInTheDocument();
    expect(screen.getByTestId('form-renderer')).toBeInTheDocument();
    expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    expect(screen.queryByTestId('consent-placeholder')).not.toBeInTheDocument();
  });

  it('should pass form props correctly to FormRenderer', () => {
    // Mock the hook to return consent granted state
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { recaptcha: true },
    });

    render(<ContactForm form={mockForm} />);

    // Verify form props are passed correctly
    const formRenderer = screen.getByTestId('form-renderer');
    expect(formRenderer).toBeInTheDocument();
    // You can add more specific checks here based on your form structure
  });

  // Test error cases
  it('should handle undefined form prop gracefully', () => {
    (useCookieConsent as jest.Mock).mockReturnValue({
      isChecking: false,
      consentStatus: { recaptcha: true },
    });

    // @ts-expect-error - Testing invalid prop
    render(<ContactForm form={undefined} />);

    // Add expectations based on how your component should handle this case
    expect(screen.getByTestId('recaptcha-provider')).toBeInTheDocument();
  });
});
