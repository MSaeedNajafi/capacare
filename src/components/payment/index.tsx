'use client';

import { useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedStripePaymentForm } from './embedded-payment-form';
import { EmbeddedVippsPayment } from '@/components/payment/embedded-vipps-payment';
import { isoCountries } from '@/utils/iso-3166-countries/country-codes';

interface PaymentHandlerProps {
  content: {
    nextButton: string;
    title: string;
    modal: {
      title: string;
    };
  };
}

const PaymentTab = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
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

export const PaymentHandler = ({ content }: PaymentHandlerProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'vipps'>('stripe');

  const bankLocations = isoCountries.map((country) => ({
    name: country.Name,
    code: country.Code,
  }));

  const embeddedStripePaymentFormContent = {
    nextButton: content.nextButton,
    title: content.title,
    modal: {
      title: content.modal.title,
    },
  };

  const renderPaymentContent = () => {
    if (selectedCountry === 'NO') {
      return (
        <div>
          <div className="-mt-3 mb-6 flex gap-3">
            <PaymentTab active={paymentMethod === 'stripe'} onClick={() => setPaymentMethod('stripe')}>
              Donate with Stripe
            </PaymentTab>
            <PaymentTab active={paymentMethod === 'vipps'} onClick={() => setPaymentMethod('vipps')}>
              Donate with Vipps
            </PaymentTab>
          </div>

          <div className="rounded-lg bg-white">
            {paymentMethod === 'stripe' ? <EmbeddedStripePaymentForm content={embeddedStripePaymentFormContent} /> : <EmbeddedVippsPayment />}
          </div>
        </div>
      );
    }

    if (selectedCountry === 'NL') {
      return <EmbeddedStripePaymentForm content={embeddedStripePaymentFormContent} />;
    }

    return <EmbeddedStripePaymentForm content={embeddedStripePaymentFormContent} />;
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <label className="block text-sm text-gray-500">Your country (Required provide accurate payment options):</label>
        <div className="relative">
          <CountrySelector locations={bankLocations} onCountryChange={setSelectedCountry} initialCountry={selectedCountry} />
        </div>
      </div>

      {renderPaymentContent()}
    </div>
  );
};
