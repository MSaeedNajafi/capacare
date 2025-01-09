/**
 * PaymentHandler Component
 *
 * A dynamic payment method selector and renderer that handles multiple payment options based on user's country.
 *
 * Core Features:
 * - Auto-detects user's country via geolocation API
 * - Supports multiple payment methods: Donorbox (default), Stripe, and Vipps
 * - Country-specific payment method configuration
 * - Cookie consent integration for Stripe payments
 *
 * Behavior:
 * - Always includes Donorbox as a default payment option
 * - Additional payment methods are loaded based on country configuration
 * - Automatically falls back to Donorbox if selected payment method becomes unavailable
 * - Shows consent placeholder for Stripe when payment cookies are not accepted
 * - Preserves payment method selection when possible during country changes
 *
 * Props:
 * @param {CountryPaymentMethod[]} countryPaymentsMethods - Array of country-specific payment configurations
 * @param {Object} content - Content configuration for payment UI elements
 *   @param {string} content.nextButton - Text for the next/continue button
 *   @param {string} content.title - Main title for the payment section
 *   @param {Object} content.modal - Modal-specific content configuration
 *   @param {string} content.modal.title - Title for the payment modal
 */

'use client';

import { useEffect, useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedStripePaymentForm } from './embedded-payment-form';
import { EmbeddedVippsPayment } from '@/components/payment/embedded-vipps-payment';
import { EmbeddedDonorboxPayment } from 'src/components/payment/embedded-donorbox-payment';
import { StripeConsentPlaceholder } from '@/components/payment/embedded-payment-form/stripe-consent-placeholder';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import { GeoResponse } from '@/app/api/geo/route';
import { PaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import { LoadingSpinner } from '@/components/loading-spinner/loading-spinner';
import { useCookieConsent } from '@/hooks/use-cookie-consent';

const PAYMENT_METHOD_TYPES = ['donorbox', 'stripe', 'vipps'] as const;
export type PaymentMethodType = (typeof PAYMENT_METHOD_TYPES)[number];

const FALLBACK_COUNTRY = 'NO';

// Donorbox is default
const DEFAULT_PAYMENT_METHODS: PaymentMethod[] = [{ method: 'donorbox' }];

function isValidPaymentMethod(method: string): method is PaymentMethodType {
  return PAYMENT_METHOD_TYPES.includes(method as PaymentMethodType);
}

interface PaymentHandlerProps {
  countryPaymentsMethods: CountryPaymentMethod[];
}

const PAYMENT_METHODS: Record<
  PaymentMethodType,
  {
    title: string;
    component: React.ComponentType<any>;
  }
> = {
  donorbox: {
    title: 'Donorbox',
    component: EmbeddedDonorboxPayment,
  },
  stripe: {
    title: 'Stripe',
    component: EmbeddedStripePaymentForm,
  },
  vipps: {
    title: 'Vipps',
    component: EmbeddedVippsPayment,
  },
};

interface PaymentTabProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const PaymentTab = ({ active, onClick, children }: PaymentTabProps) => (
  <button
    onClick={onClick}
    className={`
      rounded-md px-6 py-3 text-base font-medium transition-all 
      ${active ? 'border border-[#C42928] bg-primary text-white' : 'border border-transparent bg-gray-50 text-gray-600 hover:bg-gray-100'}
    `}
  >
    {children}
  </button>
);

export const PaymentHandler = ({ countryPaymentsMethods }: PaymentHandlerProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('donorbox');

  const { isChecking: isCheckingConsent, consentStatus } = useCookieConsent(['payment']);

  useEffect(() => {
    const fetchGeoLocation = async () => {
      try {
        const response = await fetch('/api/geo');
        const data: GeoResponse = await response.json();
        if (data.country) {
          setSelectedCountry(data.country);
        }
      } catch (error) {
        setSelectedCountry(FALLBACK_COUNTRY);
      }
    };

    if (!selectedCountry) {
      fetchGeoLocation();
    }
  }, [selectedCountry]);

  const getAvailablePaymentMethods = (countryCode: string): PaymentMethod[] => {
    // Start with only donorbox as default
    const methods: PaymentMethod[] = [...DEFAULT_PAYMENT_METHODS];

    const countryConfig = countryPaymentsMethods?.find((method) => method.country.code === countryCode);

    if (countryConfig?.additionalPaymentMethods) {
      // Add configured payment methods for the country
      countryConfig.additionalPaymentMethods.forEach((methodObj) => {
        if (isValidPaymentMethod(methodObj.method) && !methods.some((m) => m.method === methodObj.method)) {
          methods.push(methodObj);
        }
      });
    }

    return methods;
  };

  const availablePaymentMethods = selectedCountry ? getAvailablePaymentMethods(selectedCountry) : DEFAULT_PAYMENT_METHODS;

  // If the currently selected payment method is no longer available, switch to donorbox
  useEffect(() => {
    if (!availablePaymentMethods.some((m) => m.method === paymentMethod)) {
      setPaymentMethod('donorbox');
    }
  }, [availablePaymentMethods, paymentMethod]);

  const currentPaymentMethod = availablePaymentMethods.find((m) => m.method === paymentMethod);

  const renderPaymentTabs = () => {
    if (availablePaymentMethods.length === 1) return null;

    return (
      <div className="-mt-3 mb-6 flex gap-3">
        {availablePaymentMethods.map((methodObj) => (
          <PaymentTab
            key={methodObj.method}
            active={paymentMethod === methodObj.method}
            onClick={() => setPaymentMethod(methodObj.method as PaymentMethodType)}
          >
            {PAYMENT_METHODS[methodObj.method as PaymentMethodType].title}
          </PaymentTab>
        ))}
      </div>
    );
  };

  const renderPaymentContent = () => {
    if (isCheckingConsent) {
      return <LoadingSpinner />;
    }

    if (paymentMethod === 'stripe' && !consentStatus.payment) {
      return <StripeConsentPlaceholder />;
    }

    const PaymentComponent = PAYMENT_METHODS[paymentMethod].component;

    const commonProps = {
      country: selectedCountry,
      paymentMethod: currentPaymentMethod,
    };

    const componentProps = paymentMethod === 'stripe' ? { ...commonProps, content: true } : commonProps;

    return (
      <div className="rounded-lg bg-white">
        <PaymentComponent {...componentProps} />
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <label className="block text-sm text-gray-500">Your country (Required to provide accurate payment options):</label>
        <div className="relative">
          <CountrySelector onCountryChange={setSelectedCountry} initialCountry={selectedCountry} />
        </div>
      </div>

      {renderPaymentTabs()}
      {renderPaymentContent()}
    </div>
  );
};
