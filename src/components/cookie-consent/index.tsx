'use client';

import React, { useEffect, useState } from 'react';

// Type Definitions
// ---------------

// Define the possible categories of cookies we'll manage
type ConsentCategory = 'necessary' | 'functionality' | 'tracking' | 'targeting';

// Interface for tracking the consent status of each cookie category
interface ConsentPreferences {
  necessary: boolean;
  functionality: boolean;
  tracking: boolean;
  targeting: boolean;
}

// Interface for storing information about each cookie category
interface CookieCategoryInfo {
  title: string;
  description: string;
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

// Main Component
// -------------
export const CookieConsent = () => {
  // State Management
  // ---------------
  const [showConsent, setShowConsent] = useState<boolean>(false);
  const [showPreferences, setShowPreferences] = useState<boolean>(false);

  // Initialize consent preferences with necessary cookies enabled by default
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    necessary: true,
    functionality: false,
    tracking: false,
    targeting: false,
  });

  // Cookie Category Definitions
  // -------------------------
  const cookieCategories: CookieCategories = {
    necessary: {
      title: 'Essential Cookies',
      description: 'Required for the website to function properly. Cannot be disabled.',
    },
    functionality: {
      title: 'Functionality Cookies',
      description: 'Enable enhanced features and personalization.',
    },
    tracking: {
      title: 'Analytics Cookies',
      description: 'Help us understand how visitors interact with our website.',
    },
    targeting: {
      title: 'Marketing Cookies',
      description: 'Used to deliver personalized advertisements.',
    },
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
      } catch (e) {
        console.error('Error parsing stored consent:', e);
        setShowConsent(true);
      }
    }
  }, []);

  // Utility Functions
  // ----------------

  // Function to handle loading of scripts based on consent
  const handleScriptLoading = (consentPreferences: ConsentPreferences): void => {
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

        newScript.type = 'text/javascript';
        newScript.textContent = script.textContent;

        if (script.parentNode) {
          script.parentNode.replaceChild(newScript, script);
        }
      }
    });
  };

  // Consent Management Functions
  // --------------------------
  const handleAcceptAll = (): void => {
    const allConsent: ConsentPreferences = {
      necessary: true,
      functionality: true,
      tracking: true,
      targeting: true,
    };

    setPreferences(allConsent);
    localStorage.setItem('cookieConsent', JSON.stringify(allConsent));
    handleScriptLoading(allConsent);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handleEssentialOnly = (): void => {
    const essentialConsent: ConsentPreferences = {
      necessary: true,
      functionality: false,
      tracking: false,
      targeting: false,
    };

    setPreferences(essentialConsent);
    localStorage.setItem('cookieConsent', JSON.stringify(essentialConsent));
    handleScriptLoading(essentialConsent);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handleSavePreferences = (): void => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    handleScriptLoading(preferences);
    setShowConsent(false);
    setShowPreferences(false);
  };

  const handlePreferenceChange = (category: ConsentCategory): void => {
    if (category === 'necessary') return; // Necessary cookies can't be disabled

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
          max-w-2xl -translate-x-1/2 -translate-y-1/2 transform overflow-y-auto rounded-lg border
          border-danger-500 bg-secondary-500 p-8 shadow-xl"
        >
          <div className="mb-4 font-heading text-xl font-bold text-danger-500">Cookie Preferences</div>
          <div className="mb-6 font-body leading-relaxed text-danger-500">
            Customize your cookie preferences below. Some cookies are necessary for the website to function and cannot be disabled.
          </div>

          {/* Cookie category toggles */}
          {(Object.entries(cookieCategories) as [ConsentCategory, CookieCategoryInfo][]).map(([category, { title, description }]) => (
            <div key={category} className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <div className="font-heading font-semibold text-danger-500">{title}</div>
                <PreferencesToggle
                  category={category}
                  checked={preferences[category]}
                  onChange={() => handlePreferenceChange(category)}
                  disabled={category === 'necessary'}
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
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. You can choose to accept all
            cookies or customize your preferences.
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
