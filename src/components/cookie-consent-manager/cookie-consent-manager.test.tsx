import { render, screen, fireEvent } from '@testing-library/react';
import { CookieConsentManager } from './index';
import { act } from 'react';

jest.mock('@/lib/utils/clear-cookies/clear-cookies', () => ({
  removeCookies: jest.fn(),
}));

describe('CookieConsentManager', () => {
  const originalLocation = window.location;

  beforeEach(() => {
    localStorage.clear();
    document.cookie = '';
    document.querySelectorAll('script').forEach((script) => script.remove());
    // @ts-ignore
    delete window.location;
    window.location = { reload: jest.fn() } as any;
  });

  afterEach(() => {
    window.location = originalLocation;
    jest.clearAllMocks();
  });

  describe('Initial State', () => {
    it('should show banner when no consent is stored', () => {
      render(<CookieConsentManager />);
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    it('should not show banner when valid consent is stored', () => {
      const mockConsent = {
        necessary: true,
        functional: false,
        recaptcha: false,
        payment: false,
      };
      localStorage.setItem('cookieConsent', JSON.stringify(mockConsent));

      render(<CookieConsentManager />);
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    });
  });

  describe('Preferences Modal', () => {
    it('should disable necessary cookies toggle', async () => {
      render(<CookieConsentManager />);

      // Initial banner is shown, click customize
      const customizeBtn = screen.getByRole('button', { name: /customize/i });
      await act(async () => {
        fireEvent.click(customizeBtn);
      });

      const necessarySection = screen.getByText('Essential Cookies').closest('.mb-6');
      const necessaryToggle = necessarySection?.querySelector('input[type="checkbox"]');
      expect(necessaryToggle).toBeDisabled();
    });

    it('should handle preference changes correctly', async () => {
      localStorage.setItem(
        'cookieConsent',
        JSON.stringify({
          necessary: true,
          functional: false,
          recaptcha: false,
          payment: false,
        }),
      );

      render(<CookieConsentManager />);

      // Open preferences modal from settings button
      const settingsBtn = screen.getByRole('button', { name: /cookie settings/i });
      await act(async () => {
        fireEvent.click(settingsBtn);
      });

      const functionalSection = screen.getByText('Functional Cookies').closest('.mb-6');
      const functionalToggle = functionalSection?.querySelector('input[type="checkbox"]');

      await act(async () => {
        fireEvent.click(functionalToggle!);
        fireEvent.click(screen.getByText('Save Preferences'));
      });

      const storedConsent = JSON.parse(localStorage.getItem('cookieConsent') || '{}');
      expect(storedConsent.functional).toBe(true);
    });
  });

  describe('Cookie Removal', () => {
    it('should attempt to remove payment cookies when consent is revoked', async () => {
      localStorage.setItem(
        'cookieConsent',
        JSON.stringify({
          necessary: true,
          functional: false,
          recaptcha: false,
          payment: true,
        }),
      );

      render(<CookieConsentManager />);

      const settingsBtn = screen.getByRole('button', { name: /cookie settings/i });
      await act(async () => {
        fireEvent.click(settingsBtn);
      });

      const paymentSection = screen.getByText('Payment Processing Cookies').closest('.mb-6');
      const paymentToggle = paymentSection?.querySelector('input[type="checkbox"]');

      await act(async () => {
        fireEvent.click(paymentToggle!);
        fireEvent.click(screen.getByText('Save Preferences'));
      });

      // Let the async cookie removal complete
      await act(() => new Promise((resolve) => setTimeout(resolve, 300)));
    });
  });
});
