'use client';

import { ChangeEvent, useCallback, useState } from 'react';
import { Card, CardBody } from '@nextui-org/react';
import { getClientStripe } from '@/utils/stripe/get-client-stripe';
import { CheckoutModal } from '@/components/payment/checkout-modal';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { Text } from '@/components/common/text';

const stripePromise = getClientStripe();

export type PaymentType = 'one-time' | 'monthly';
type Amount = string;

interface ContentText {
  title: string;
  paymentTypes: {
    oneTime: string;
    monthly: string;
  };
  customAmountPlaceholder: string;
  nextButton: string;
  modal: Partial<{
    title: string;
    loading: string;
    failed: string;
    cancel: string;
  }>;
}

interface DefaultValues {
  paymentType: PaymentType;
  amount: string;
  predefinedAmounts: string[];
  currency: string;
}

interface PaymentFormProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  initialPaymentType?: PaymentType;
  initialAmount?: Amount;
  predefinedAmounts?: Amount[];
  currency?: string;
  content?: Partial<ContentText>;
  defaults?: Partial<DefaultValues>;
  country: string;
}

const DEFAULT_CONTENT: ContentText = {
  title: 'Support Us',
  paymentTypes: {
    oneTime: 'One-time',
    monthly: 'Monthly',
  },
  customAmountPlaceholder: 'Custom Amount',
  nextButton: 'Proceed to Donate',
  modal: {
    title: 'Complete Your Donation',
    loading: 'Preparing your checkout...',
    failed: 'Failed to load checkout. Please try again.',
    cancel: 'Cancel',
  },
};

const DEFAULT_VALUES: DefaultValues = {
  paymentType: 'one-time',
  amount: '',
  predefinedAmounts: ['10', '50', '100'],
  currency: 'eur',
};

export const EmbeddedStripePaymentForm = ({
  onError,
  initialPaymentType = DEFAULT_VALUES.paymentType,
  initialAmount = DEFAULT_VALUES.amount,
  predefinedAmounts = DEFAULT_VALUES.predefinedAmounts,
  currency = DEFAULT_VALUES.currency,
  content = DEFAULT_CONTENT,
  country,
}: PaymentFormProps) => {
  const finalContent: ContentText = {
    ...DEFAULT_CONTENT,
    ...content,
    paymentTypes: {
      ...DEFAULT_CONTENT.paymentTypes,
      ...content.paymentTypes,
    },
    modal: {
      ...DEFAULT_CONTENT.modal,
      ...content.modal,
    },
  };

  // Form state
  const [paymentType, setPaymentType] = useState<PaymentType>(initialPaymentType);
  const [amount, setAmount] = useState<Amount>(initialAmount);
  const [isCustomAmount, setIsCustomAmount] = useState(false);

  // Stripe checkout state
  const [isOpen, setIsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAmount = (value: string): boolean => {
    const numAmount = parseFloat(value);
    return !isNaN(numAmount) && numAmount > 0;
  };

  const handlePredefinedAmountClick = (value: string) => {
    setAmount(value);
    setIsCustomAmount(false);
  };

  const handleCustomAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAmount(e.target.value);
    setIsCustomAmount(true);
  };

  const resetAmounts = () => {
    setAmount('');
    setIsCustomAmount(false);
  };

  const createCheckoutSession = useCallback(async () => {
    if (!validateAmount(amount)) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: Math.round(parseFloat(amount) * 100), // Convert to cents
          currency,
          paymentType,
          country,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setClientSecret(data.client_secret);
      setIsOpen(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setError(errorMessage);
      onError?.(error instanceof Error ? error : new Error(errorMessage));
    } finally {
      setIsLoading(false);
      resetAmounts();
    }
  }, [amount, currency, paymentType, onError]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setClientSecret(null);
    }, 100);
  };

  const getButtonClasses = (isActive: boolean): string => {
    return `cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all ${
      isActive
        ? 'border-[#D84A4A] bg-white hover:bg-white !text-black'
        : 'border-gray-200 bg-white !text-black hover:bg-white hover:border-[#0B1F3A]/20'
    }`;
  };

  return (
    <>
      <Card className="bg-white" shadow="md">
        <CardBody className="p-6">
          <Text variant="h4" className="mb-6">
            {finalContent.title}
          </Text>

          {/* Payment Type Tabs */}
          <div className="mb-6 flex gap-3">
            <Button
              className={getButtonClasses(paymentType === 'one-time')}
              onClick={() => setPaymentType('one-time')}
              aria-label="One-time payment"
              color={CustomButtonColor.Primary}
              size="md"
            >
              {finalContent.paymentTypes.oneTime}
            </Button>
            <Button
              className={getButtonClasses(paymentType === 'monthly')}
              onClick={() => setPaymentType('monthly')}
              aria-label="Monthly payment"
              size="md"
            >
              {finalContent.paymentTypes.monthly}
            </Button>
          </div>

          {/* Amount Buttons */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            {predefinedAmounts.map((value) => (
              <Button
                key={value}
                className={getButtonClasses(amount === value && !isCustomAmount)}
                onClick={() => handlePredefinedAmountClick(value)}
                aria-label={`Select amount: ${currency} ${value}`}
                size="lg"
              >
                {value} {currency}
              </Button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <input
            type="text"
            placeholder={finalContent.customAmountPlaceholder}
            className="mb-6 w-full rounded-lg border-2 border-gray-200 px-4 py-3 transition-all placeholder:text-gray-400 focus:border-[#0B1F3A]/20 focus:outline-none"
            onChange={handleCustomAmountChange}
            value={isCustomAmount ? amount : ''}
            aria-label="Custom amount input"
          />

          {/* Error Display */}
          {error && (
            <div className="mb-4 text-primary-500" role="alert">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button className="w-full rounded-lg py-4 transition-all" onClick={createCheckoutSession} disabled={isLoading}>
            {isLoading ? 'Processing...' : finalContent.nextButton}
          </Button>
        </CardBody>
      </Card>

      {/* Stripe Checkout Modal */}
      <CheckoutModal
        isOpen={isOpen}
        onClose={handleClose}
        clientSecret={clientSecret}
        stripePromise={stripePromise}
        isLoading={isLoading}
        texts={{
          title: finalContent.modal.title,
          loadingText: finalContent.modal.loading,
          failedText: finalContent.modal.failed,
          cancelButton: finalContent.modal.cancel,
        }}
      />
    </>
  );
};
