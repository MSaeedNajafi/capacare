'use client';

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
  return (
    <div className="space-y-8 rounded-md">
      <div className="mb-4">
        <CountrySelector locations={bankDetails} />
      </div>

      <EmbeddedPaymentForm
        content={{
          nextButton: content.nextButton,
          title: content.title,
          modal: {
            title: content.modal.title,
          },
        }}
      />
    </div>
  );
};
