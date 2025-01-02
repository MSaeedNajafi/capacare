'use client';

import React, { useEffect, useState } from 'react';
import {
  ConsentCategory,
  ConsentPreferences,
  CookieCategories,
  CookieCategoryInfo,
  isValidCategory,
  isValidPreferences,
} from '@/lib/common-types/consent';

const cookieCategories: CookieCategories = {
  necessary: {
    title: 'Essential Cookies',
    description:
      'Required for the website to function properly. These cookies enable basic functions like page navigation, secure areas, and proper website operation.',
    required: true,
  },
  functional: {
    title: 'Functional Cookies',
    description:
      'Enable enhanced features and website performance monitoring through Vercels platform. These cookies help us improve your experience.',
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

interface PreferencesToggleProps {
  category: ConsentCategory;
  checked: boolean;
  onChange: () => void;
  disabled: boolean;
}

const removeCookies = (revokedCategories: ConsentCategory[]): void => {
  const removeStripeMCookie = () => {
    const domains = ['m.stripe.com', '.m.stripe.com', 'stripe.com', '.stripe.com'];

    domains.forEach((domain) => {
      document.cookie = `m=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure; samesite=none`;
      document.cookie = `m=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure`;
    });
  };

  const cookies = document.cookie.split(';');

  revokedCategories.forEach((category) => {
    if (category === 'payment') {
      removeStripeMCookie();

      cookies.forEach((cookie) => {
        const [name] = cookie.split('=').map((c) => c.trim());
        if (name.includes('stripe') || name === 'm') {
          const domains = ['.stripe.com', 'm.stripe.com', 'b.stripe.com', '.stripe.network', window.location.hostname];

          domains.forEach((domain) => {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; secure; samesite=none`;
          });
        }
      });
    }
  });

  const verifyMCookieRemoval = () => {
    const allCookies = document.cookie.split(';');
    return !allCookies.some((cookie) => cookie.trim().startsWith('m='));
  };

  if (!verifyMCookieRemoval()) {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = 'about:blank';
    document.body.appendChild(iframe);

    if (iframe.contentWindow) {
      iframe.contentWindow.document.cookie = 'm=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=m.stripe.com; secure; samesite=none';
    }

    document.body.removeChild(iframe);
  }
};

export const CookieConsentManager = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    necessary: true,
    functional: false,
    recaptcha: false,
    payment: false,
  });

  useEffect(() => {
    const initializeConsent = () => {
      const storedConsent = localStorage.getItem('cookieConsent');

      if (!storedConsent) {
        setShowBanner(true);
      } else {
        try {
          const parsedData = JSON.parse(storedConsent);

          if (isValidPreferences(parsedData)) {
            setPreferences(parsedData);
            handleScriptLoading(parsedData);
          } else {
            setShowBanner(true);
          }
        } catch (e) {
          setShowBanner(true);
        }
      }
      setIsInitialized(true);
    };

    initializeConsent();
  }, []);

  useEffect(() => {
    const handleOpenSettings = () => {
      setShowPreferences(true);
      setShowBanner(false);
    };

    window.addEventListener('openCookieSettings', handleOpenSettings);
    return () => window.removeEventListener('openCookieSettings', handleOpenSettings);
  }, []);

  const handleScriptLoading = (consentPreferences: ConsentPreferences): void => {
    if (consentPreferences.recaptcha) {
      const existingRecaptcha = document.querySelector('script[src*="recaptcha"]');
      if (!existingRecaptcha) {
        const script = document.createElement('script');
        script.src = 'https://www.google.com/recaptcha/api.js';
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      }
    }

    const scripts = document.querySelectorAll('script[data-cookie-consent]');
    scripts.forEach((script) => {
      const category = script.getAttribute('data-cookie-consent') as ConsentCategory;
      if (consentPreferences[category]) {
        const newScript = document.createElement('script');
        Array.from(script.attributes).forEach((attr) => {
          if (attr.name !== 'data-cookie-consent') {
            newScript.setAttribute(attr.name, attr.value);
          }
        });
        newScript.textContent = script.textContent;
        script.parentNode?.replaceChild(newScript, script);
      }
    });
  };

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
    setShowBanner(false);
    setShowPreferences(false);
    window.dispatchEvent(new Event('storage'));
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
    setShowBanner(false);
    setShowPreferences(false);
    window.dispatchEvent(new Event('storage'));
  };

  const handleSavePreferences = async (): Promise<void> => {
    const rawData = JSON.parse(localStorage.getItem('cookieConsent') || '{}');

    if (!isValidPreferences(rawData)) {
      console.error('Invalid preferences data in localStorage');
      return;
    }

    const previousPreferences = rawData;
    const revokedCategories = Object.keys(previousPreferences)
      .filter(isValidCategory)
      .filter((category) => previousPreferences[category] === true && preferences[category] === false);

    if (revokedCategories.includes('payment')) {
      removeCookies(revokedCategories);
      await new Promise((resolve) => setTimeout(resolve, 100));

      const mCookieStillExists = document.cookie.split(';').some((cookie) => cookie.trim().startsWith('m='));

      if (mCookieStillExists) {
        removeCookies(revokedCategories);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    window.dispatchEvent(new Event('storage'));
    window.location.reload();
  };

  const handlePreferenceChange = (category: ConsentCategory): void => {
    if (cookieCategories[category].required) return;

    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const PreferencesToggle = ({ checked, onChange, disabled }: PreferencesToggleProps) => (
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

  if (!isInitialized) {
    return null;
  }

  if (!showBanner && !showPreferences) {
    return (
      <button
        onClick={() => setShowPreferences(true)}
        className="fixed bottom-4 right-4 z-50 rounded-md border border-danger-500
                    bg-secondary-500 px-4 py-2 font-body text-danger-500
                    shadow-lg transition-colors duration-200 hover:bg-secondary-600"
        aria-label="Cookie Settings"
      >
        Cookie Settings
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-danger-500/50">
      {showPreferences ? (
        <div
          className="fixed left-1/2 top-1/2 z-[51] max-h-[90vh] w-11/12
                        max-w-2xl -translate-x-1/2 -translate-y-1/2 transform overflow-y-auto
                        rounded-lg border border-danger-500 bg-secondary-500 p-8 shadow-xl"
          role="dialog"
          aria-label="Cookie Preferences"
        >
          <div className="mb-4 font-heading text-xl font-bold text-danger-500">Cookie Preferences</div>
          <div className="mb-6 font-body leading-relaxed text-danger-500">
            Customize your cookie preferences below. Some cookies are necessary for the website to function and cannot be disabled.
          </div>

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

          <div className="flex justify-end gap-4">
            <button
              onClick={() => setShowPreferences(false)}
              className="rounded-md border border-danger-600 bg-danger-500 px-4
                                py-2 font-body text-secondary-500 transition-colors
                                duration-200 hover:bg-danger-600"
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
        <div
          className="mx-auto w-full max-w-3xl rounded-t-lg border-x border-t
                        border-danger-500 bg-secondary-500 p-6 shadow-xl"
          role="alertdialog"
          aria-label="Cookie Consent"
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
