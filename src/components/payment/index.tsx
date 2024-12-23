'use client';

import { useEffect, useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedStripePaymentForm } from './embedded-payment-form';
import { EmbeddedVippsPayment } from '@/components/payment/embedded-vipps-payment';
import { CountryPaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import { GeoResponse } from '@/app/api/geo/route';
import { isoCountries } from '@/utils/iso-3166-countries/country-codes';

// Define supported payment methods
export type PaymentMethod = 'stripe' | 'vipps';

const FALLBACK_COUNTRY = 'NO';

// Type guard to check if a string is a valid PaymentMethod
function isValidPaymentMethod(method: string): method is PaymentMethod {
  return ['stripe', 'vipps'].includes(method);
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

const PAYMENT_METHODS: Record<
  PaymentMethod,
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

const PaymentTab = ({ active, onClick, children }: PaymentTabProps) => (
  <button
    onClick={onClick}
    className={`
      rounded-md 
      px-6 
      py-3 
      text-base 
      font-medium 
      transition-all 
      ${active ? 'border border-[#C42928] bg-primary text-white' : 'border border-transparent bg-gray-50 text-gray-600 hover:bg-gray-100'}
    `}
  >
    {children}
  </button>
);

export const PaymentHandler = ({ countryPaymentsMethods, content }: PaymentHandlerProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('stripe');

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

    // Only fetch if no country is selected
    if (!selectedCountry) {
      fetchGeoLocation();
    }
  }, [selectedCountry]);

  const getAvailablePaymentMethods = (countryCode: string): PaymentMethod[] => {
    const methods: PaymentMethod[] = ['stripe'];

    const countryConfig = countryPaymentsMethods?.find((method) => method.country.code === countryCode);

    if (countryConfig?.additionalPaymentMethods) {
      countryConfig.additionalPaymentMethods.forEach((method) => {
        if (isValidPaymentMethod(method)) {
          methods.push(method);
        }
      });
    }

    return methods;
  };

  const availablePaymentMethods = selectedCountry ? getAvailablePaymentMethods(selectedCountry) : ['stripe'];

  const embeddedStripePaymentFormContent = {
    nextButton: content.nextButton,
    title: content.title,
    modal: {
      title: content.modal.title,
    },
  };

  const renderPaymentTabs = () => {
    if (availablePaymentMethods.length === 1) return null;

    return (
      <div className="-mt-3 mb-6 flex gap-3">
        {availablePaymentMethods.map((method) => (
          <PaymentTab
            key={method}
            active={paymentMethod === method}
            onClick={() => setPaymentMethod(method as PaymentMethod)} // Type assertion here
          >
            {PAYMENT_METHODS[method as PaymentMethod].title}
          </PaymentTab>
        ))}
      </div>
    );
  };

  const renderPaymentContent = () => {
    const PaymentComponent = PAYMENT_METHODS[paymentMethod].component;

    return (
      <div className="rounded-lg bg-white">
        <PaymentComponent content={paymentMethod === 'stripe' ? embeddedStripePaymentFormContent : undefined} />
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
