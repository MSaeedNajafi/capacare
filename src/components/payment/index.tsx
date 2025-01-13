/**
 * PaymentHandler Component - A comprehensive donation method manager with geolocation and country-specific routing.
 * Features:
 * - Multi-payment method support (Donorbox, Stripe, Vipps)
 * - Geolocation-based country detection
 * - Cookie consent integration for Stripe
 * - Dynamic payment method tabs
 * - Responsive design
 *
 * @component
 * @param {Object} props
 * @param {CountryPaymentMethod[]} props.countryPaymentsMethods - Country-specific payment method configurations
 * @param {string} props.defaultInternationalDonorboxForm - Default Donorbox form URL for international donations
 * @param {CountryDonorboxForm[]} props.countryDonorboxForms - Country-specific Donorbox form configurations
 *
 * Payment Methods:
 * - Donorbox: Default payment method, always available
 * - Stripe: Requires cookie consent, falls back to consent placeholder if not granted
 * - Vipps: Available for supported countries only
 *
 * Key Behaviors:
 * - Auto-detects user's country (falls back to 'NO' if geolocation fails)
 * - Dynamically updates available payment methods based on selected country
 * - Falls back to Donorbox if selected payment method becomes unavailable
 * - Preserves payment method selection when possible during country changes
 * - Hides payment tabs when only one method is available
 *
 * State Management:
 * - Tracks selected country
 * - Manages payment method selection
 * - Handles cookie consent status
 * - Manages loading states
 *
 * UI Components:
 * - Country selector dropdown
 * - Payment method tabs (when multiple methods available)
 * - Dynamic payment form container
 * - Loading spinner for consent checks
 */

'use client';

import { useEffect, useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedStripePaymentForm } from './embedded-payment-form';
import { EmbeddedVippsPayment } from '@/components/payment/embedded-vipps-payment';
import { EmbeddedDonorboxPayment } from 'src/components/payment/embedded-donorbox-payment';
import { StripeConsentPlaceholder } from '@/components/payment/embedded-payment-form/stripe-consent-placeholder';
import { CountryDonorboxForm, CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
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

interface PaymentHandlerProps {
  countryPaymentsMethods: CountryPaymentMethod[];
  defaultInternationalDonorboxForm: string;
  countryDonorboxForms: CountryDonorboxForm[];
}

export const PaymentHandler = ({ countryPaymentsMethods, defaultInternationalDonorboxForm, countryDonorboxForms }: PaymentHandlerProps) => {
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
      defaultInternationalDonorboxForm: defaultInternationalDonorboxForm,
      countryDonorboxForms: countryDonorboxForms,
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
