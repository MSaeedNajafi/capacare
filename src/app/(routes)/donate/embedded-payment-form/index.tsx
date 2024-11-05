'use client';

import { useState, ChangeEvent, useCallback } from 'react';
import { Card, CardBody, Button } from '@nextui-org/react';
import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { getClientStripe } from '@/utils/stripe/get-client-stripe';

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

const CONSTANTS = {
  TEXT: {
    TITLE: 'Payment',
    PAYMENT_TYPES: {
      ONE_TIME: 'One-time',
      MONTHLY: 'Monthly',
    },
    CUSTOM_AMOUNT_PLACEHOLDER: 'Custom Amount',
    COMMENT_LABEL: 'Write us a comment',
    NEXT_BUTTON: 'Proceed to Payment',
    MODAL_TITLE: 'Complete Your Payment',
  },
  DEFAULTS: {
    PAYMENT_TYPE: 'one-time' as PaymentType,
    AMOUNT: '',
    PREDEFINED_AMOUNTS: ['10', '50', '100'],
    CURRENCY: 'eur',
  },
  CLASSES: {
    BUTTON_BASE: 'cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all',
    BUTTON_ACTIVE: 'border-[#D84A4A] bg-[#D84A4A]/5 text-primary-500',
    BUTTON_INACTIVE: 'border-gray-200 bg-white text-gray-600 hover:border-[#0B1F3A]/20',
    INPUT:
      'mb-6 w-full rounded-lg border-2 border-gray-200 px-4 py-3 transition-all placeholder:text-gray-400 focus:border-[#0B1F3A]/20 focus:outline-none',
    CHECKBOX: 'h-5 w-5 rounded border-gray-300 text-[#D84A4A] focus:ring-[#D84A4A]',
    NEXT_BUTTON: 'w-full cursor-pointer rounded-lg bg-primary-500 py-4 font-medium text-white transition-all hover:bg-warning-500',
  },
};

export const EmbeddedPaymentForm = ({
  onSuccess,
  onError,
  initialPaymentType = CONSTANTS.DEFAULTS.PAYMENT_TYPE,
  initialAmount = CONSTANTS.DEFAULTS.AMOUNT,
  predefinedAmounts = CONSTANTS.DEFAULTS.PREDEFINED_AMOUNTS,
  currency = CONSTANTS.DEFAULTS.CURRENCY,
}: PaymentFormProps) => {
  // Form state
  const [paymentType, setPaymentType] = useState<PaymentType>(initialPaymentType);
  const [amount, setAmount] = useState<Amount>(initialAmount);

  // Stripe checkout state
  const [isOpen, setIsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAmount = (value: string): boolean => {
    const numAmount = parseFloat(value);
    return !isNaN(numAmount) && numAmount > 0;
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
    return `${CONSTANTS.CLASSES.BUTTON_BASE} ${isActive ? CONSTANTS.CLASSES.BUTTON_ACTIVE : CONSTANTS.CLASSES.BUTTON_INACTIVE}`;
  };

  return (
    <>
      <Card className="border border-gray-100 bg-white shadow-lg">
        <CardBody className="p-6">
          <h2 className="mb-6 text-2xl font-bold text-[#0B1F3A]">{CONSTANTS.TEXT.TITLE}</h2>

          {/* Payment Type Tabs */}
          <div className="mb-6 flex gap-3">
            <button
              className={getButtonClasses(paymentType === 'one-time')}
              onClick={() => setPaymentType('one-time')}
              type="button"
              aria-label="One-time payment"
            >
              {CONSTANTS.TEXT.PAYMENT_TYPES.ONE_TIME}
            </button>
            <button
              className={getButtonClasses(paymentType === 'monthly')}
              onClick={() => setPaymentType('monthly')}
              type="button"
              aria-label="Monthly payment"
            >
              {CONSTANTS.TEXT.PAYMENT_TYPES.MONTHLY}
            </button>
          </div>

          {/* Amount Buttons */}
          <div className="mb-6 grid grid-cols-3 gap-3">
            {predefinedAmounts.map((value) => (
              <button
                key={value}
                className={getButtonClasses(amount === value)}
                onClick={() => setAmount(value)}
                type="button"
                aria-label={`Select amount: ${currency} ${value}`}
              >
                {value} {currency}
              </button>
            ))}
          </div>

          {/* Custom Amount Input */}
          <input
            type="text"
            placeholder={`${CONSTANTS.TEXT.CUSTOM_AMOUNT_PLACEHOLDER}`}
            className={CONSTANTS.CLASSES.INPUT}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
            value={!predefinedAmounts.includes(amount) ? amount : ''}
            aria-label="Custom amount input"
          />

          {/* Error Display */}
          {error && (
            <div className="mb-4 text-red-500" role="alert">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <Button className={CONSTANTS.CLASSES.NEXT_BUTTON} onClick={createCheckoutSession} disabled={isLoading}>
            {isLoading ? 'Processing...' : CONSTANTS.TEXT.NEXT_BUTTON}
          </Button>
        </CardBody>
      </Card>

      {/* Stripe Checkout Modal */}
      <Modal isOpen={isOpen} onClose={handleClose} size="5xl" scrollBehavior="inside" aria-labelledby="payment-modal-title">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader id="payment-modal-title" className="text-xl font-semibold">
                {CONSTANTS.TEXT.MODAL_TITLE}
              </ModalHeader>
              <ModalBody className="py-6">
                {isLoading ? (
                  <div className="py-4 text-center">Loading checkout...</div>
                ) : clientSecret ? (
                  <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
                    <EmbeddedCheckout className="max-h-[55dvh]" />
                  </EmbeddedCheckoutProvider>
                ) : (
                  <div className="py-4 text-center">Failed to load checkout</div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button
                  color="secondary"
                  variant="flat"
                  onPress={() => {
                    onClose();
                    handleClose();
                  }}
                >
                  Cancel
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};
