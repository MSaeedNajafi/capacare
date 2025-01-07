import { render, screen, fireEvent } from '@testing-library/react';
import { CookieConsentManager } from './index';
import { act } from 'react';

jest.mock('@/lib/utils/clear-cookies/clear-cookies', () => ({
  removeCookies: jest.fn(),
}));

describe('CookieConsentManager', () => {
  const originalLocation = window.location;
  const mockStorageEvent = new Event('storage');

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

    it('should show banner when stored consent is invalid JSON', () => {
      localStorage.setItem('cookieConsent', 'invalid-json');
      render(<CookieConsentManager />);
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });

    it('should show banner when stored consent has invalid structure', () => {
      localStorage.setItem('cookieConsent', JSON.stringify({ invalid: true }));
      render(<CookieConsentManager />);
      expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    });
  });

  describe('Banner Actions', () => {
    it('should handle Accept All correctly', async () => {
      render(<CookieConsentManager />);

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /accept all/i }));
      });

      const storedConsent = JSON.parse(localStorage.getItem('cookieConsent') || '{}');
      expect(storedConsent).toEqual({
        necessary: true,
        functional: true,
        recaptcha: true,
        payment: true,
      });
    });

    it('should handle Essential Only correctly', async () => {
      render(<CookieConsentManager />);

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /essential only/i }));
      });

      const storedConsent = JSON.parse(localStorage.getItem('cookieConsent') || '{}');
      expect(storedConsent).toEqual({
        necessary: true,
        functional: false,
        recaptcha: false,
        payment: false,
      });
    });

    it('should load recaptcha script when consent is given', async () => {
      const mockConsent = {
        necessary: true,
        functional: false,
        recaptcha: true,
        payment: false,
      };
      localStorage.setItem('cookieConsent', JSON.stringify(mockConsent));

      render(<CookieConsentManager />);

      const recaptchaScript = document.querySelector('script[src*="recaptcha"]');
      expect(recaptchaScript).toBeInTheDocument();
    });
  });

  describe('Preferences Modal', () => {
    it('should handle opening preferences from cookie settings button', async () => {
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
      const settingsBtn = screen.getByRole('button', { name: /cookie settings/i });

      await act(async () => {
        fireEvent.click(settingsBtn);
      });

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('should handle canceling preferences', async () => {
      render(<CookieConsentManager />);

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /customize/i }));
      });

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
      });

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('should handle storage event to open settings', async () => {
      render(<CookieConsentManager />);

      await act(async () => {
        window.dispatchEvent(new Event('openCookieSettings'));
      });

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('should handle other cookie consent scripts', async () => {
      const testScript = document.createElement('script');
      testScript.setAttribute('data-cookie-consent', 'functional');
      testScript.textContent = 'test';
      document.body.appendChild(testScript);

      localStorage.setItem(
        'cookieConsent',
        JSON.stringify({
          necessary: true,
          functional: true,
          recaptcha: false,
          payment: false,
        }),
      );

      render(<CookieConsentManager />);

      const scripts = document.querySelectorAll('script');
      const hasReplacedScript = Array.from(scripts).some((script) => !script.hasAttribute('data-cookie-consent') && script.textContent === 'test');
      expect(hasReplacedScript).toBe(true);
    });
  });

  describe('Script Loading', () => {
    it('should handle script loading based on consent', async () => {
      // Add test script
      const script = document.createElement('script');
      script.setAttribute('data-cookie-consent', 'payment');
      script.setAttribute('id', 'test-script');
      document.body.appendChild(script);

      // Set consent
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

      const scripts = document.querySelectorAll('script');
      const hasLoadedScript = Array.from(scripts).some((s) => !s.hasAttribute('data-cookie-consent') && s.getAttribute('id') === 'test-script');
      expect(hasLoadedScript).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should handle invalid preferences during save', async () => {
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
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
      const settingsBtn = screen.getByRole('button', { name: /cookie settings/i });
      await act(async () => {
        fireEvent.click(settingsBtn);
      });

      // Set invalid data after opening modal
      localStorage.setItem('cookieConsent', '{}');

      const saveButton = screen.getByRole('button', { name: /save preferences/i });
      await act(async () => {
        fireEvent.click(saveButton);
      });

      expect(consoleErrorSpy).toHaveBeenCalledWith('Invalid preferences data in localStorage');
      consoleErrorSpy.mockRestore();
    });
  });
});
