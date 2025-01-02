'use client';

import React, { useEffect, useState } from 'react';

// Type Definitions
// ---------------

// Define the categories of cookies we'll manage
type ConsentCategory = 'necessary' | 'functional' | 'recaptcha' | 'payment';

// Interface for tracking consent status of each cookie category
interface ConsentPreferences {
  necessary: boolean; // Vercel essential deployment cookies
  functional: boolean; // Vercel enhancement cookies (A/B testing, etc.)
  recaptcha: boolean; // Google reCAPTCHA cookies
  payment: boolean; // Stripe payment processing cookies
}

// Interface for storing information about each cookie category
interface CookieCategoryInfo {
  title: string;
  description: string;
  required?: boolean; // If true, this category cannot be disabled
}

// Type for mapping cookie categories to their information
type CookieCategories = {
  [key in ConsentCategory]: CookieCategoryInfo;
};

// Props for our toggle switch component
interface PreferencesToggleProps {
  category: ConsentCategory;
  checked: boolean;
  onChange: () => void;
  disabled: boolean;
}

// Cookie domain configurations for cleanup
const COOKIE_DOMAINS = {
  google: '.google.com',
  stripe: '.stripe.com',
  vercel: '.vercel.app',
} as const;

// Main Component
// -------------
export const CookieConsent: React.FC = () => {
  // State Management
  // ---------------
  const [showConsent, setShowConsent] = useState<boolean>(false);
  const [showPreferences, setShowPreferences] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Initialize consent preferences with necessary cookies enabled by default
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    necessary: true, // Always true and cannot be disabled
    functional: false,
    recaptcha: false,
    payment: false,
  });

  // Cookie Category Definitions
  // -------------------------
  const cookieCategories: CookieCategories = {
    necessary: {
      title: 'Essential Cookies',
      description:
        'Required for the website to function properly. These cookies enable basic functions like page navigation and access to secure areas of the website.',
      required: true,
    },
    functional: {
      title: 'Functional Cookies',
      description: 'Enable enhanced features and website performance monitoring through Vercel platform.',
    },
    recaptcha: {
      title: 'Security Cookies (reCAPTCHA)',
      description: 'Power our anti-spam system to protect our contact forms from automated bots. These cookies are from Google reCAPTCHA service.',
    },
    payment: {
      title: 'Payment Processing Cookies',
      description:
        'Enable secure donation processing through Stripe. These cookies are essential only when making donations and are only set when you use the donation feature.',
    },
  };

  // Cookie Management Functions
  // -------------------------

  // Function to clean up cookies based on user preferences
  const manageCookies = (preferences: ConsentPreferences) => {
    const cookies = document.cookie.split(';');

    cookies.forEach((cookie) => {
      const [name] = cookie.split('=');
      const trimmedName = name.trim();

      // Handle Vercel cookies - keep necessary ones
      if (trimmedName.startsWith('__vercel')) {
        if (!preferences.necessary && !trimmedName.includes('_live_token')) {
          removeCookie(trimmedName, COOKIE_DOMAINS.vercel);
        }
        return;
      }

      // Handle Google cookies (reCAPTCHA)
      if ((trimmedName.includes('google') || trimmedName.startsWith('_ga')) && !preferences.recaptcha) {
        removeCookie(trimmedName, COOKIE_DOMAINS.google);
      }

      // Handle Stripe cookies
      if (trimmedName.includes('stripe') && !preferences.payment) {
        removeCookie(trimmedName, COOKIE_DOMAINS.stripe);
      }
    });
  };

  // Helper function to remove a cookie
  const removeCookie = (name: string, domain: string) => {
    const cookieOptions = [`${name}=`, 'expires=Thu, 01 Jan 1970 00:00:00 GMT', 'path=/', `domain=${domain}`].join('; ');

    document.cookie = cookieOptions;
  };

  // Function to handle loading of scripts based on consent
  const handleScriptLoading = (consentPreferences: ConsentPreferences): void => {
    // Handle reCAPTCHA loading
    const existingRecaptcha = document.querySelector('script[src*="recaptcha"]');
    if (consentPreferences.recaptcha && !existingRecaptcha) {
      const recaptchaScript = document.createElement('script');
      recaptchaScript.src = 'https://www.google.com/recaptcha/api.js';
      recaptchaScript.async = true;
      recaptchaScript.defer = true;
      document.body.appendChild(recaptchaScript);
    }

    // Handle Stripe loading
    const existingStripe = document.querySelector('script[src*="stripe"]');
    if (consentPreferences.payment && !existingStripe) {
      const stripeScript = document.createElement('script');
      stripeScript.src = 'https://js.stripe.com/v3/';
      stripeScript.async = true;
      document.body.appendChild(stripeScript);
    }

    // Handle other scripts with data-cookie-consent attribute
    const scripts = document.querySelectorAll('script[data-cookie-consent]');
    scripts.forEach((script) => {
      const consentLevel = script.getAttribute('data-cookie-consent') as ConsentCategory;
      if (consentPreferences[consentLevel]) {
        const newScript = document.createElement('script');

        // Copy all attributes except data-cookie-consent
        Array.from(script.attributes).forEach((attr) => {
          if (attr.name !== 'data-cookie-consent') {
            newScript.setAttribute(attr.name, attr.value);
          }
        });

        newScript.textContent = script.textContent;
        if (script.parentNode) {
          script.parentNode.replaceChild(newScript, script);
        }
      }
    });
  };

  // Effects
  // -------
  useEffect(() => {
    // Check for existing consent when component mounts
    const storedConsent = localStorage.getItem('cookieConsent');
    if (!storedConsent) {
      setShowConsent(true);
    } else {
      try {
        const savedPreferences = JSON.parse(storedConsent) as ConsentPreferences;
        setPreferences(savedPreferences);
        handleScriptLoading(savedPreferences);
        manageCookies(savedPreferences);
      } catch (e) {
        console.error('Error parsing stored consent:', e);
        setShowConsent(true);
      }
    }
    setIsInitialized(true);
  }, []);

  // Consent Management Functions
  // --------------------------
  const handleAcceptAll = (): void => {
    const allConsent: ConsentPreferences = {
      necessary: true,
      functional: true,
      recaptcha: true,
      payment: true,
    };

    setPreferences(allConsent);
    localStorage.setItem('cookieConsent', JSON.stringify(allConsent));
    handleScriptLoading(allConsent);
    manageCookies(allConsent);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handleEssentialOnly = (): void => {
    const essentialConsent: ConsentPreferences = {
      necessary: true,
      functional: false,
      recaptcha: false,
      payment: false,
    };

    setPreferences(essentialConsent);
    localStorage.setItem('cookieConsent', JSON.stringify(essentialConsent));
    handleScriptLoading(essentialConsent);
    manageCookies(essentialConsent);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handleSavePreferences = (): void => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    handleScriptLoading(preferences);
    manageCookies(preferences);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handlePreferenceChange = (category: ConsentCategory): void => {
    if (cookieCategories[category].required) return;

    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  // Toggle Switch Component
  // ---------------------
  const PreferencesToggle: React.FC<PreferencesToggleProps> = ({ category, checked, onChange, disabled }) => (
    <div className="relative inline-block h-6 w-12">
      <label className="relative block h-full w-full">
        <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} className="absolute h-0 w-0 opacity-0" />
        <span
          className={`absolute bottom-0 left-0 right-0 top-0 cursor-pointer 
            ${checked ? 'bg-primary-500' : 'bg-default-600'} 
            ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
            rounded-full transition-colors duration-300
            before:absolute before:bottom-0.5 before:left-0.5 before:h-5 before:w-5 
            before:rounded-full before:bg-white before:transition-transform before:duration-300 
            before:content-[''] ${checked ? 'before:translate-x-6' : ''}`}
        />
      </label>
    </div>
  );

  // Only render after initialization to prevent flash of content
  if (!isInitialized) {
    return null;
  }

  // Render Functions
  // --------------

  // Render settings button when banner is hidden
  if (!showConsent && !showPreferences) {
    return (
      <button
        onClick={() => setShowPreferences(true)}
        className="fixed bottom-4 right-4 z-50 rounded-md border border-danger-500
          bg-secondary-500 px-4 py-2 font-body text-danger-500
          shadow-lg transition-colors duration-200 hover:bg-secondary-600"
      >
        Cookie Settings
      </button>
    );
  }

  // Main Render
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-danger-500/50">
      {showPreferences ? (
        // Preferences Panel
        <div
          className="fixed left-1/2 top-1/2 z-[51] max-h-[90vh] w-11/12
            max-w-2xl -translate-x-1/2 -translate-y-1/2 transform overflow-y-auto
            rounded-lg border border-danger-500 bg-secondary-500 p-8 shadow-xl"
        >
          <div className="mb-4 font-heading text-xl font-bold text-danger-500">Cookie Preferences</div>
          <div className="mb-6 font-body leading-relaxed text-danger-500">
            Customize your cookie preferences below. Some cookies are necessary for the website to function and cannot be disabled.
          </div>

          {/* Cookie category toggles */}
          {(Object.entries(cookieCategories) as [ConsentCategory, CookieCategoryInfo][]).map(([category, { title, description, required }]) => (
            <div key={category} className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-heading font-semibold text-danger-500">{title}</div>
                <PreferencesToggle
                  category={category}
                  checked={preferences[category]}
                  onChange={() => handlePreferenceChange(category)}
                  disabled={required || false}
                />
              </div>
              <div className="font-body text-sm text-danger-400">{description}</div>
            </div>
          ))}

          {/* Action buttons */}
          <div className="flex justify-end gap-4">
            <button
              onClick={() => setShowPreferences(false)}
              className="rounded-md bg-default-500 px-4 py-2 font-body
                text-secondary-500 transition-colors duration-200 hover:bg-default-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSavePreferences}
              className="rounded-md bg-primary-500 px-4 py-2 font-body
                text-secondary-500 transition-colors duration-200 hover:bg-primary-600"
            >
              Save Preferences
            </button>
          </div>
        </div>
      ) : (
        // Initial Consent Banner
        <div
          className="mx-auto w-full max-w-3xl rounded-t-lg border-x border-t
            border-danger-500 bg-secondary-500 p-6 shadow-xl"
        >
          <div className="mb-4 font-heading text-xl font-bold text-danger-500">Cookie Consent</div>
          <div className="mb-6 font-body leading-relaxed text-danger-500">
            We use cookies to enhance your browsing experience and protect our website from spam. Essential cookies help our website function
            properly. Additional cookies are used for security (reCAPTCHA) and payment processing (Stripe) when you use those features. You can choose
            to accept all cookies or customize your preferences.
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
            <button
              onClick={handleEssentialOnly}
              className="rounded-md border border-danger-600 bg-danger-500 px-4
                py-2 font-body text-secondary-500 transition-colors
                duration-200 hover:bg-danger-600"
            >
              Essential Only
            </button>
            <button
              onClick={() => setShowPreferences(true)}
              className="rounded-md border border-danger-600 bg-danger-500 px-4
                py-2 font-body text-secondary-500 transition-colors
                duration-200 hover:bg-danger-600"
            >
              Customize
            </button>
            <button
              onClick={handleAcceptAll}
              className="rounded-md border border-primary-600 bg-primary-500 px-4
                py-2 font-body text-secondary-500 transition-colors
                duration-200 hover:bg-primary-600 sm:ml-2"
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CookieConsent;
