import { removeCookies } from './clear-cookies';
import { ConsentCategory, ConsentPreferences, isValidCategory, isValidPreferences } from '@/lib/common-types/consent';

const originalDefineProperty = Object.defineProperty;

describe('consent type validation', () => {
  describe('isValidCategory', () => {
    test('should return true for valid categories', () => {
      const validCategories: string[] = ['necessary', 'functional', 'recaptcha', 'payment'];
      validCategories.forEach((category) => {
        expect(isValidCategory(category)).toBe(true);
      });
    });

    test('should return false for invalid categories', () => {
      const invalidCategories = ['marketing', 'analytics', '', 'invalid'];
      invalidCategories.forEach((category) => {
        expect(isValidCategory(category)).toBe(false);
      });
    });
  });

  describe('isValidPreferences', () => {
    test('should return true for valid preferences object', () => {
      const validPreferences: ConsentPreferences = {
        necessary: true,
        functional: false,
        recaptcha: true,
        payment: false,
      };
      expect(isValidPreferences(validPreferences)).toBe(true);
    });

    test('should return false for invalid preferences object', () => {
      const invalidPreferences = [
        {
          necessary: true,
          functional: false,
          // Missing categories
          payment: true,
        },
        {
          necessary: true,
          functional: 'false', // Wrong type
          recaptcha: true,
          payment: false,
        } as unknown,
        null,
        undefined,
        '',
        123,
      ];

      invalidPreferences.forEach((prefs) => {
        expect(isValidPreferences(prefs)).toBe(false);
      });
    });
  });
});

describe('removeCookies', () => {
  let documentCookies: string[];
  let cookieGetter: jest.Mock;
  let cookieSetter: jest.Mock;
  let mockIframe: {
    style: { display: string };
    src: string;
    contentWindow?: { document: { cookie: string } };
  };
  let mockCreateElement: jest.Mock;
  let mockAppendChild: jest.Mock;
  let mockRemoveChild: jest.Mock;
  let originalDocument: typeof document;

  beforeAll(() => {
    // Store original document
    originalDocument = { ...document };
  });

  beforeEach(() => {
    // Reset cookies array
    documentCookies = [];
    cookieGetter = jest.fn(() => documentCookies.join(';'));
    cookieSetter = jest.fn((cookie: string) => {
      const [nameValue] = cookie.split(';');
      const [name] = nameValue.split('=');
      documentCookies = documentCookies.filter((c) => !c.startsWith(name));
      if (!cookie.includes('expires=Thu, 01 Jan 1970')) {
        documentCookies.push(nameValue);
      }
    });

    // Create mock iframe
    mockIframe = {
      style: { display: 'none' },
      src: '',
      contentWindow: { document: { cookie: '' } },
    };

    // Set up mocks
    mockCreateElement = jest.fn(() => mockIframe);
    mockAppendChild = jest.fn();
    mockRemoveChild = jest.fn();

    // Mock document properties
    originalDefineProperty(document, 'cookie', {
      get: cookieGetter,
      set: cookieSetter,
      configurable: true,
    });

    originalDefineProperty(document, 'createElement', {
      value: mockCreateElement,
      configurable: true,
      writable: true,
    });

    originalDefineProperty(document.body, 'appendChild', {
      value: mockAppendChild,
      configurable: true,
      writable: true,
    });

    originalDefineProperty(document.body, 'removeChild', {
      value: mockRemoveChild,
      configurable: true,
      writable: true,
    });

    // Mock window.location.hostname
    originalDefineProperty(window, 'location', {
      value: { hostname: 'test.com' },
      configurable: true,
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('should remove Stripe cookies when payment category is revoked', () => {
    documentCookies = ['m=123', 'stripe.csrf=token', 'other_cookie=value'];

    const revokedCategories: ConsentCategory[] = ['payment'];
    removeCookies(revokedCategories);

    const setCookieCalls = cookieSetter.mock.calls.map((call) => call[0]);

    const hasMCookieExpiration = setCookieCalls.some((call) => call.startsWith('m=; expires=Thu, 01 Jan 1970'));
    const hasStripeCookieExpiration = setCookieCalls.some((call) => call.startsWith('stripe.csrf=; expires=Thu, 01 Jan 1970'));
    const hasOtherCookieExpiration = setCookieCalls.some((call) => call.startsWith('other_cookie=; expires=Thu, 01 Jan 1970'));

    expect(hasMCookieExpiration).toBe(true);
    expect(hasStripeCookieExpiration).toBe(true);
    expect(hasOtherCookieExpiration).toBe(false);
  });

  test('should not remove any cookies when non-payment category is revoked', () => {
    documentCookies = ['m=123', 'stripe.csrf=token', 'other_cookie=value'];

    const revokedCategories: ConsentCategory[] = ['functional'];
    removeCookies(revokedCategories);

    expect(documentCookies).toEqual(['m=123', 'stripe.csrf=token', 'other_cookie=value']);
  });

  test('should create and remove iframe when m cookie persists', () => {
    documentCookies = ['m=123'];
    cookieGetter.mockImplementation(() => 'm=123'); // Force m cookie to persist

    const revokedCategories: ConsentCategory[] = ['payment'];
    removeCookies(revokedCategories);

    expect(mockCreateElement).toHaveBeenCalledWith('iframe');
    expect(mockAppendChild).toHaveBeenCalled();
    expect(mockRemoveChild).toHaveBeenCalled();
    expect(mockIframe.style.display).toBe('none');
    expect(mockIframe.src).toBe('about:blank');
  });

  test('should not create iframe when m cookie is successfully removed', () => {
    documentCookies = ['other_cookie=value'];
    cookieGetter.mockImplementation(() => 'other_cookie=value');

    const revokedCategories: ConsentCategory[] = ['payment'];
    removeCookies(revokedCategories);

    expect(mockCreateElement).not.toHaveBeenCalled();
    expect(mockAppendChild).not.toHaveBeenCalled();
    expect(mockRemoveChild).not.toHaveBeenCalled();
  });

  test('should handle empty cookie string', () => {
    documentCookies = [];
    cookieGetter.mockImplementation(() => '');

    const revokedCategories: ConsentCategory[] = ['payment'];
    expect(() => {
      removeCookies(revokedCategories);
    }).not.toThrow();
  });
});
