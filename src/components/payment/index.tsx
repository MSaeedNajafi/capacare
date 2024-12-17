'use client';

import { useState } from 'react';
import { CountrySelector } from '@/components/country-selector';
import { EmbeddedPaymentForm } from './embedded-payment-form';
import { BankLocation } from '@/lib/common-types/bank-location';

interface PaymentHandlerProps {
  bankDetails: BankLocation[];
  content: {
    nextButton: string;
    title: string;
    modal: {
      title: string;
    };
  };
}

export const PaymentHandler = ({ bankDetails, content }: PaymentHandlerProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('');

  const renderPaymentContent = () => {
    if (selectedCountry === 'NL') {
      return (
        <EmbeddedPaymentForm
          content={{
            nextButton: content.nextButton,
            title: content.title,
            modal: {
              title: content.modal.title,
            },
          }}
        />
      );
    }

    return (
      <div className="rounded-lg bg-gray-50 p-6 text-center">
        <h3 className="mb-2 text-lg font-medium">Different Payment Options</h3>
        <p className="text-gray-600">Please contact our support team for payment options available in your region.</p>
      </div>
    );
  };

  return (
    <div className="space-y-8 rounded-md">
      <div className="mb-4">
        <CountrySelector locations={bankDetails} onCountryChange={setSelectedCountry} initialCountry={selectedCountry} />
      </div>

      {renderPaymentContent()}
    </div>
  );
};
