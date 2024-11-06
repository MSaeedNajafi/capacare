'use client';

import { ChangeEvent, useCallback, useState } from 'react';
import { Card, CardBody } from '@nextui-org/react';
import { getClientStripe } from '@/utils/stripe/get-client-stripe';
import { CheckoutModal } from '@/app/(routes)/donate/checkout-modal';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { Text } from '@/components/common/text';

const stripePromise = getClientStripe();

export type PaymentType = 'one-time' | 'monthly';
type Amount = string;

interface PaymentFormProps {
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  initialPaymentType?: PaymentType;
  initialAmount?: Amount;
  predefinedAmounts?: Amount[];
  currency?: string;
}

const CONTENT = {
  TEXT: {
    TITLE: 'Support Us',
    PAYMENT_TYPES: {
      ONE_TIME: 'One-time',
      MONTHLY: 'Monthly',
    },
    CUSTOM_AMOUNT_PLACEHOLDER: 'Custom Amount',
    COMMENT_LABEL: 'Write us a comment',
    NEXT_BUTTON: 'Proceed to Donate',
    MODAL_TITLE: 'Complete Your Donation',
    MODAL: {
      TITLE: 'Complete Your Donation',
      LOADING: 'Preparing your checkout...',
      FAILED: 'Failed to load checkout. Please try again.',
      CANCEL: 'Cancel',
    },
  },
  DEFAULTS: {
    PAYMENT_TYPE: 'one-time' as PaymentType,
    AMOUNT: '',
    PREDEFINED_AMOUNTS: ['10', '50', '100'],
    CURRENCY: 'eur',
  },
};

const STYLES = {
  BUTTON_BASE: 'cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all',
  BUTTON_ACTIVE: 'border-[#D84A4A] bg-white hover:bg-white !text-black',
  BUTTON_INACTIVE: 'border-gray-200 bg-white !text-black hover:bg-white hover:border-[#0B1F3A]/20',
  INPUT:
    'mb-6 w-full rounded-lg border-2 border-gray-200 px-4 py-3 transition-all placeholder:text-gray-400 focus:border-[#0B1F3A]/20 focus:outline-none',
  NEXT_BUTTON: 'w-full rounded-lg py-4 transition-all',
  CARD: 'border border-gray-100 bg-white shadow-lg',
  CARD_BODY: 'p-6',
  TITLE: 'mb-6',
  PAYMENT_TYPE_CONTAINER: 'mb-6 flex gap-3',
  AMOUNT_GRID: 'mb-6 grid grid-cols-3 gap-3',
  ERROR_MESSAGE: 'mb-4 text-primary-500',
};

export const EmbeddedPaymentForm = ({
  onError,
  initialPaymentType = CONTENT.DEFAULTS.PAYMENT_TYPE,
  initialAmount = CONTENT.DEFAULTS.AMOUNT,
  predefinedAmounts = CONTENT.DEFAULTS.PREDEFINED_AMOUNTS,
  currency = CONTENT.DEFAULTS.CURRENCY,
}: PaymentFormProps) => {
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
    }
  }, [amount, currency, paymentType, onError]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setClientSecret(null);
    }, 100);
  };

  const getButtonClasses = (isActive: boolean): string => {
    return `${STYLES.BUTTON_BASE} ${isActive ? STYLES.BUTTON_ACTIVE : STYLES.BUTTON_INACTIVE}`;
  };

  return (
    <>
      <Card className={STYLES.CARD}>
        <CardBody className={STYLES.CARD_BODY}>
          <Text variant="h4" className={STYLES.TITLE}>
            {CONTENT.TEXT.TITLE}
          </Text>

          {/* Payment Type Tabs */}
          <div className={STYLES.PAYMENT_TYPE_CONTAINER}>
            <Button
              className={getButtonClasses(paymentType === 'one-time')}
              onClick={() => setPaymentType('one-time')}
              aria-label="One-time payment"
              color={CustomButtonColor.Primary}
              size="md"
            >
              {CONTENT.TEXT.PAYMENT_TYPES.ONE_TIME}
            </Button>
            <Button
              className={getButtonClasses(paymentType === 'monthly')}
              onClick={() => setPaymentType('monthly')}
              aria-label="Monthly payment"
              size="md"
            >
              {CONTENT.TEXT.PAYMENT_TYPES.MONTHLY}
            </Button>
          </div>

          {/* Amount Buttons */}
          <div className={STYLES.AMOUNT_GRID}>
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
            placeholder={`${CONTENT.TEXT.CUSTOM_AMOUNT_PLACEHOLDER}`}
            className={STYLES.INPUT}
            onChange={handleCustomAmountChange}
            value={isCustomAmount ? amount : ''}
            aria-label="Custom amount input"
          />

          {/* Error Display */}
          {error && (
            <div className={STYLES.ERROR_MESSAGE} role="alert">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button className={STYLES.NEXT_BUTTON} onClick={createCheckoutSession} disabled={isLoading}>
            {isLoading ? 'Processing...' : CONTENT.TEXT.NEXT_BUTTON}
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
          title: CONTENT.TEXT.MODAL.TITLE,
          loadingText: CONTENT.TEXT.MODAL.LOADING,
          failedText: CONTENT.TEXT.MODAL.FAILED,
          cancelButton: CONTENT.TEXT.MODAL.CANCEL,
        }}
      />
    </>
  );
};
