import { renderHook } from '@testing-library/react';
import { useCookieConsent } from './use-cookie-consent';
import { ConsentPreferences } from '@/lib/common-types/consent';

describe('useCookieConsent', () => {
  const mockLocalStorage = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    clear: jest.fn(),
  };

  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: mockLocalStorage,
    });
    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should handle initial state correctly', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent(['recaptcha']));

    expect(result.current).toEqual({
      isChecking: false,
      preferences: null,
      consentStatus: {
        recaptcha: false,
      },
      hasAllConsent: false,
    });
  });

  it('should handle single category consent check', () => {
    const mockPreferences: ConsentPreferences = {
      necessary: true,
      functional: true,
      recaptcha: true,
      payment: false,
    };

    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockPreferences));

    const { result } = renderHook(() => useCookieConsent(['recaptcha']));

    expect(result.current).toEqual({
      isChecking: false,
      preferences: mockPreferences,
      consentStatus: {
        recaptcha: true,
      },
      hasAllConsent: true,
    });
  });

  it('should handle multiple categories consent check', () => {
    const mockPreferences: ConsentPreferences = {
      necessary: true,
      functional: true,
      recaptcha: true,
      payment: false,
    };

    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(mockPreferences));

    const { result } = renderHook(() => useCookieConsent(['recaptcha', 'payment']));

    expect(result.current).toEqual({
      isChecking: false,
      preferences: mockPreferences,
      consentStatus: {
        recaptcha: true,
        payment: false,
      },
      hasAllConsent: false,
    });
  });

  it('should always return true for necessary category', () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    const { result } = renderHook(() => useCookieConsent(['necessary']));

    expect(result.current.consentStatus).toEqual({
      necessary: true,
    });
    expect(result.current.hasAllConsent).toBe(true);
  });

  it('should handle localStorage errors', () => {
    mockLocalStorage.getItem.mockImplementation(() => {
      throw new Error('localStorage error');
    });

    const { result } = renderHook(() => useCookieConsent(['recaptcha', 'payment']));

    expect(result.current).toEqual({
      isChecking: false,
      preferences: null,
      consentStatus: {
        recaptcha: false,
        payment: false,
      },
      hasAllConsent: false,
    });

    expect(console.error).toHaveBeenCalledWith('Error checking cookie consent:', expect.any(Error));
  });

  it('should handle invalid JSON in localStorage', () => {
    mockLocalStorage.getItem.mockReturnValue('invalid json');

    const { result } = renderHook(() => useCookieConsent(['recaptcha']));

    expect(result.current).toEqual({
      isChecking: false,
      preferences: null,
      consentStatus: {
        recaptcha: false,
      },
      hasAllConsent: false,
    });
  });

  it('should not reinitialize on rerenders', () => {
    const { rerender } = renderHook(() => useCookieConsent(['recaptcha']));

    const initialCalls = mockLocalStorage.getItem.mock.calls.length;
    rerender();

    expect(mockLocalStorage.getItem.mock.calls.length).toBe(initialCalls);
  });
});
