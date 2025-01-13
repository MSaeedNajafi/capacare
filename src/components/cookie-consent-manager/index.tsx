/**
 * CookieConsentManager handles cookie consent preferences and displays UI for managing cookie settings.
 *
 * Features:
 * - Manages user consent for different cookie categories (necessary, functional, recaptcha, payment)
 * - Persists preferences in localStorage
 * - Handles dynamic script loading based on consent
 * - Provides banner for initial consent and detailed preferences modal
 * - Supports cookie removal when consent is revoked
 * - Responsive design with mobile considerations
 */

'use client';

import React, { useEffect, useState } from 'react';
import { ConsentCategory, ConsentPreferences, CookieCategoryInfo, isValidCategory, isValidPreferences } from '@/lib/common-types/consent';
import { CookieSettingsButton } from '@/components/cookie-consent-manager/cookie-button/cookie-settings-button';
import { removeCookies } from '@/lib/utils/clear-cookies/clear-cookies';
import { cookieCategories } from '@/components/cookie-consent-manager/cookie-categories';
import { Text } from '@/components/common/text';

interface PreferencesToggleProps {
  category: ConsentCategory;
  checked: boolean;
  onChange: () => void;
  disabled: boolean;
}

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
      .filter((category) => previousPreferences[category] === true && !preferences[category]);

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
    return <CookieSettingsButton onOpenSettings={() => setShowPreferences(true)} />;
  }

  return (
    <div className="fixed inset-0 z-1000 z-50 flex items-center justify-center bg-danger-500/50 sm:items-end">
      {showPreferences ? (
        <div
          className="fixed bottom-0 z-[51] max-h-[90vh] w-full transform overflow-y-auto rounded-t-lg border border-danger-500 bg-secondary-500 p-4 shadow-xl sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-11/12 sm:max-w-2xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg sm:p-8"
          role="dialog"
          aria-label="Cookie Preferences"
        >
          <Text variant="h4" className="mb-4 text-danger-500">
            Cookie Preferences
          </Text>
          <Text className="mb-6 text-danger-500">
            Customize your cookie preferences below. Some cookies are necessary for the website to function and cannot be disabled.
          </Text>

          {(Object.entries(cookieCategories) as [ConsentCategory, CookieCategoryInfo][]).map(([category, { title, description, required }]) => (
            <div key={category} className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <Text variant="h6" className="text-danger-500">
                  {title}
                </Text>
                <PreferencesToggle
                  category={category}
                  checked={preferences[category]}
                  onChange={() => handlePreferenceChange(category)}
                  disabled={required || false}
                />
              </div>
              <Text variant="subText" className="text-danger-400">
                {description}
              </Text>
            </div>
          ))}

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
            <button
              onClick={() => setShowPreferences(false)}
              className="w-full rounded-md border border-danger-600 bg-danger-500 px-4 py-2 font-body text-secondary-500 transition-colors duration-200 hover:bg-danger-600 sm:w-auto"
            >
              <Text variant="btnText">Cancel</Text>
            </button>
            <button
              onClick={handleSavePreferences}
              className="w-full rounded-md bg-primary-500 px-4 py-2 font-body text-secondary-500 transition-colors duration-200 hover:bg-primary-600 sm:w-auto"
            >
              <Text variant="btnText">Save Preferences</Text>
            </button>
          </div>
        </div>
      ) : (
        <div
          className="mx-4 w-full max-w-3xl rounded-t-lg border-x border-t border-danger-500 bg-secondary-500 p-4 shadow-xl sm:mx-auto sm:p-6"
          role="alertdialog"
          aria-label="Cookie Consent"
        >
          <Text variant="h4" className="mb-4 text-danger-500">
            Cookie Consent
          </Text>
          <Text className="mb-6 text-danger-500">
            We use cookies to enhance your browsing experience and protect our website from spam. Essential cookies help our website function
            properly. Additional cookies are used for security (reCAPTCHA) and payment processing (Stripe) when you use those features. You can choose
            to accept all cookies or customize your preferences. By using our website, you agree to our{' '}
            <a href="/terms-of-service" className="text-primary-500 hover:underline">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="/privacy-policy" className="text-primary-500 hover:underline">
              Privacy Policy
            </a>
            .
          </Text>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
            <button
              onClick={handleEssentialOnly}
              className="w-full rounded-md border border-danger-600 bg-danger-500 px-4 py-2 font-body text-secondary-500 transition-colors duration-200 hover:bg-danger-600 sm:w-auto"
            >
              <Text variant="btnText">Essential Only</Text>
            </button>
            <button
              onClick={() => setShowPreferences(true)}
              className="w-full rounded-md border border-danger-600 bg-danger-500 px-4 py-2 font-body text-secondary-500 transition-colors duration-200 hover:bg-danger-600 sm:w-auto"
            >
              <Text variant="btnText">Customize</Text>
            </button>
            <button
              onClick={handleAcceptAll}
              className="w-full rounded-md border border-primary-600 bg-primary-500 px-4 py-2 font-body text-secondary-500 transition-colors duration-200 hover:bg-primary-600 sm:w-auto"
            >
              <Text variant="btnText">Accept All</Text>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
