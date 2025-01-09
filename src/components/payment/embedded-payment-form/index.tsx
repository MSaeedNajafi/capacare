/**
 * EmbeddedStripePaymentForm Component - A comprehensive payment form integration with Stripe
 *
 * Features:
 * - Dual payment options: one-time and monthly subscriptions
 * - Predefined and custom amount selections
 * - Server-side integration with Stripe API
 * - Responsive layout with Next.js and NextUI components
 * - Real-time form validation
 * - Error handling and user feedback
 * - Internationalization support
 * - Secure payment processing
 * - Modal-based checkout flow
 *
 * @component
 * @prop {() => void} [onSuccess] - Callback function triggered on successful payment
 * @prop {(error: Error) => void} [onError] - Callback function triggered on payment error
 * @prop {PaymentType} [initialPaymentType='one-time'] - Initial payment frequency selection
 * @prop {Amount} [initialAmount=''] - Initial payment amount
 * @prop {Amount[]} [predefinedAmounts=['10', '50', '100']] - Array of predefined payment amounts
 * @prop {string} [currency='eur'] - Currency code for payments
 * @prop {Partial<ContentText>} [content] - Customizable text content
 * @prop {string} country - Country code for payment processing
 * @prop {Partial<DefaultValues>} [defaults] - Default values for form fields
 */

'use client';

import { ChangeEvent, useCallback, useState, useEffect } from 'react';
import { Card, CardBody } from '@nextui-org/react';
import { cleanupStripe, getClientStripe } from '@/lib/utils/stripe/get-client-stripe';
import { CheckoutModal } from '@/components/payment/checkout-modal';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { Text } from '@/components/common/text';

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

// Default content for the form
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

// Default values for the form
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
  // Merge provided content with defaults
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

  // Form state management
  const [paymentType, setPaymentType] = useState<PaymentType>(initialPaymentType);
  const [amount, setAmount] = useState<Amount>(initialAmount);
  const [isCustomAmount, setIsCustomAmount] = useState(false);

  // Stripe and checkout state management
  const [stripePromise, setStripePromise] = useState<Promise<any> | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initializeStripe = async () => {
      try {
        if (mounted) {
          const stripe = await getClientStripe();
          setStripePromise(Promise.resolve(stripe));
        }
      } catch (error) {
        console.error('Failed to initialize Stripe:', error);
        if (mounted) {
          setError('Failed to initialize payment system');
        }
      }
    };

    initializeStripe();

    return () => {
      mounted = false;
      // Clean up Stripe when the component unmounts
      cleanupStripe();
    };
  }, []);

  // Form validation
  const validateAmount = (value: string): boolean => {
    const numAmount = parseFloat(value);
    return !isNaN(numAmount) && numAmount > 0;
  };

  // Form event handlers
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

  // Checkout session creation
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
  }, [amount, currency, paymentType, onError, country]);

  // Modal management
  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setClientSecret(null);
    }, 100);
  };

  // Utility functions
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

          {/* Payment Type Selection */}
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

          {/* Amount Selection */}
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
          <Button className="w-full rounded-lg py-4 transition-all" onClick={createCheckoutSession} disabled={isLoading || !stripePromise}>
            {isLoading ? 'Processing...' : finalContent.nextButton}
          </Button>
        </CardBody>
      </Card>

      {/* Stripe Checkout Modal - Only render when stripePromise exists */}
      {stripePromise && clientSecret && (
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
      )}
    </>
  );
};
