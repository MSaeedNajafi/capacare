'use client';

import { useEffect, useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedStripePaymentForm } from './embedded-payment-form';
import { EmbeddedVippsPayment } from '@/components/payment/embedded-vipps-payment';
import { StripeConsentPlaceholder } from '@/components/payment/embedded-payment-form/stripe-consent-placeholder';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import { GeoResponse } from '@/app/api/geo/route';
import { PaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';

const PAYMENT_METHOD_TYPES = ['stripe', 'vipps'] as const;
export type PaymentMethodType = (typeof PAYMENT_METHOD_TYPES)[number];

const FALLBACK_COUNTRY = 'NO';

// Type guard to ensure payment method is valid
function isValidPaymentMethod(method: string): method is PaymentMethodType {
  return PAYMENT_METHOD_TYPES.includes(method as PaymentMethodType);
}

interface PaymentHandlerProps {
  countryPaymentsMethods: CountryPaymentMethod[];
  content: {
    nextButton: string;
    title: string;
    modal: {
      title: string;
    };
  };
}

// Registry of available payment methods and their components
const PAYMENT_METHODS: Record<
  PaymentMethodType,
  {
    title: string;
    component: React.ComponentType<any>;
  }
> = {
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

const useStripeConsent = () => {
  const [hasConsent, setHasConsent] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Function to check current consent status
    const checkConsent = () => {
      try {
        const storedConsent = localStorage.getItem('cookieConsent');
        if (!storedConsent) {
          setHasConsent(false);
          setIsLoading(false);
          return;
        }

        const preferences = JSON.parse(storedConsent);
        setHasConsent(preferences.payment === true);
        setIsLoading(false);
      } catch (e) {
        console.error('Error checking cookie consent:', e);
        setHasConsent(false);
        setIsLoading(false);
      }
    };

    // Check initial consent
    checkConsent();

    // Listen for changes in consent
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'cookieConsent') {
        checkConsent();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { hasConsent, isLoading };
};

// Payment tab component for switching between payment methods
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

export const PaymentHandler = ({ countryPaymentsMethods, content }: PaymentHandlerProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('stripe');
  const { hasConsent, isLoading } = useStripeConsent();

  useEffect(() => {
    const fetchGeoLocation = async () => {
      try {
        const response = await fetch('/api/geo');
        const data: GeoResponse = await response.json();
        if (data.country) {
          setSelectedCountry(data.country);
        }
      } catch (error) {
        console.error('Failed to fetch geolocation:', error);
        setSelectedCountry(FALLBACK_COUNTRY);
      }
    };

    if (!selectedCountry) {
      fetchGeoLocation();
    }
  }, [selectedCountry]);

  const getAvailablePaymentMethods = (countryCode: string): PaymentMethod[] => {
    const methods: PaymentMethod[] = [{ method: 'stripe' }];

    const countryConfig = countryPaymentsMethods?.find((method) => method.country.code === countryCode);

    if (countryConfig?.additionalPaymentMethods) {
      countryConfig.additionalPaymentMethods.forEach((methodObj) => {
        if (isValidPaymentMethod(methodObj.method)) {
          methods.push(methodObj);
        }
      });
    }

    return methods;
  };

  // Get available payment methods based on selected country
  const availablePaymentMethods = selectedCountry ? getAvailablePaymentMethods(selectedCountry) : [{ method: 'stripe' }];

  // Get the currently selected payment method configuration
  const currentPaymentMethod = availablePaymentMethods.find((m) => m.method === paymentMethod);

  const renderPaymentTabs = () => {
    // Don't show tabs if only one payment method is available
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
    // Show loading spinner while checking consent
    if (isLoading) {
      return (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
        </div>
      );
    }

    // Show placeholder if Stripe is selected but consent is not given
    if (paymentMethod === 'stripe' && !hasConsent) {
      return <StripeConsentPlaceholder />;
    }

    // Get the component for the selected payment method
    const PaymentComponent = PAYMENT_METHODS[paymentMethod].component;

    return (
      <div className="rounded-lg bg-white">
        <PaymentComponent content={paymentMethod === 'stripe' ? content : undefined} country={selectedCountry} paymentMethod={currentPaymentMethod} />
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Country selector section */}
      <div className="space-y-2">
        <label className="block text-sm text-gray-500">Your country (Required to provide accurate payment options):</label>
        <div className="relative">
          <CountrySelector onCountryChange={setSelectedCountry} initialCountry={selectedCountry} />
        </div>
      </div>

      {/* Payment method tabs and content */}
      {renderPaymentTabs()}
      {renderPaymentContent()}
    </div>
  );
};
