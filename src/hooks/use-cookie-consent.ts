import { useState, useEffect, useRef } from 'react';
import { ConsentCategory, ConsentPreferences } from '@/lib/common-types/consent';

interface CookieConsentResult {
  isChecking: boolean;
  preferences: ConsentPreferences | null;
  consentStatus: Partial<ConsentPreferences>;
  hasAllConsent: boolean;
}

/**
 * Hook to check cookie consent for specified categories.
 *
 * @param categoriesToCheck - Array of consent categories to verify
 * @returns Object containing consent check results and current preferences
 *
 * @example
 * // Check single category
 * const { isChecking, consentStatus } = useCookieConsent(['recaptcha']);
 *
 * @example
 * // Check multiple categories
 * const { isChecking, consentStatus, hasAllConsent } = useCookieConsent(['recaptcha', 'payment']);
 */
export function useCookieConsent(categoriesToCheck: ConsentCategory[]): CookieConsentResult {
  const initializeRef = useRef(false);

  const [state, setState] = useState<{
    isChecking: boolean;
    preferences: ConsentPreferences | null;
    consentStatus: Partial<ConsentPreferences>;
  }>({
    isChecking: true,
    preferences: null,
    consentStatus: {},
  });

  useEffect(() => {
    if (initializeRef.current) {
      return;
    }
    initializeRef.current = true;

    try {
      const storedConsent = localStorage.getItem('cookieConsent');
      let newPreferences: ConsentPreferences | null = null;
      let newConsentStatus: Partial<ConsentPreferences> = {};

      if (storedConsent) {
        newPreferences = JSON.parse(storedConsent) as ConsentPreferences;

        categoriesToCheck.forEach((category) => {
          if (newPreferences) {
            newConsentStatus[category] = category === 'necessary' ? true : newPreferences[category];
          }
        });
      } else {
        categoriesToCheck.forEach((category) => {
          newConsentStatus[category] = category === 'necessary';
        });
      }

      setState({
        isChecking: false,
        preferences: newPreferences,
        consentStatus: newConsentStatus,
      });
    } catch (e) {
      console.error('Error checking cookie consent:', e);

      // Handle error case
      const errorStatus = categoriesToCheck.reduce((acc, category) => {
        acc[category] = category === 'necessary';
        return acc;
      }, {} as Partial<ConsentPreferences>);

      setState({
        isChecking: false,
        preferences: null,
        consentStatus: errorStatus,
      });
    }
  }, [categoriesToCheck]);

  const hasAllConsent = categoriesToCheck.every((category) => state.consentStatus[category] === true);

  return {
    isChecking: state.isChecking,
    preferences: state.preferences,
    consentStatus: state.consentStatus,
    hasAllConsent,
  };
}
