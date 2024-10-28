'use client';

import { useState, ChangeEvent } from 'react';
import { Card, CardBody } from '@nextui-org/react';

export type PaymentType = 'one-time' | 'monthly';
type Amount = string;

interface PaymentFormProps {
  onAmountChange?: (amount: Amount) => void;
  onPaymentTypeChange?: (type: PaymentType) => void;
  onCommentChange?: (showComment: boolean) => void;
  initialPaymentType?: PaymentType;
  initialAmount?: Amount;
  predefinedAmounts?: Amount[];
  currency?: string;
}

const CONSTANTS = {
  COLORS: {
    PRIMARY: '#D84A4A',
    SECONDARY: '#0B1F3A',
    PRIMARY_LIGHT: '#D84A4A/5',
    GRAY: {
      100: '#FFFFFF',
      200: '#gray-200',
      400: '#gray-400',
      600: '#gray-600',
    },
  },
  TEXT: {
    TITLE: 'Payment',
    PAYMENT_TYPES: {
      ONE_TIME: 'One-time',
      MONTHLY: 'Monthly',
    },
    CUSTOM_AMOUNT_PLACEHOLDER: 'Custom Amount',
    COMMENT_LABEL: 'Write us a comment',
    NEXT_BUTTON: 'Next',
  },
  DEFAULTS: {
    PAYMENT_TYPE: 'one-time' as PaymentType,
    AMOUNT: '',
    PREDEFINED_AMOUNTS: ['10', '50', '100'],
    CURRENCY: '€',
  },
  CLASSES: {
    BUTTON_BASE: 'cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all',
    BUTTON_ACTIVE: 'border-[#D84A4A] bg-[#D84A4A]/5 text-[#D84A4A]',
    BUTTON_INACTIVE: 'border-gray-200 bg-white text-gray-600 hover:border-[#0B1F3A]/20',
    INPUT:
      'mb-6 w-full rounded-lg border-2 border-gray-200 px-4 py-3 transition-all placeholder:text-gray-400 focus:border-[#0B1F3A]/20 focus:outline-none',
    CHECKBOX: 'h-5 w-5 rounded border-gray-300 text-[#D84A4A] focus:ring-[#D84A4A]',
    NEXT_BUTTON: 'w-full cursor-pointer rounded-lg bg-[#D84A4A] py-4 font-medium text-white transition-all hover:bg-[#0B1F3A]',
  },
};

export const Payment = ({
  onAmountChange,
  onPaymentTypeChange,
  onCommentChange,
  initialPaymentType = CONSTANTS.DEFAULTS.PAYMENT_TYPE,
  initialAmount = CONSTANTS.DEFAULTS.AMOUNT,
  predefinedAmounts = CONSTANTS.DEFAULTS.PREDEFINED_AMOUNTS,
  currency = CONSTANTS.DEFAULTS.CURRENCY,
}: PaymentFormProps) => {
  const [paymentType, setPaymentType] = useState<PaymentType>(initialPaymentType);
  const [amount, setAmount] = useState<Amount>(initialAmount);
  const [showComment, setShowComment] = useState<boolean>(false);

  const handlePaymentTypeChange = (type: PaymentType): void => {
    setPaymentType(type);
    onPaymentTypeChange?.(type);
  };

  const handleAmountChange = (value: Amount): void => {
    setAmount(value);
    onAmountChange?.(value);
  };

  const handleCustomAmountChange = (e: ChangeEvent<HTMLInputElement>): void => {
    handleAmountChange(e.target.value);
  };

  const handleCommentChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setShowComment(e.target.checked);
    onCommentChange?.(e.target.checked);
  };

  const getButtonClasses = (isActive: boolean): string => {
    return `${CONSTANTS.CLASSES.BUTTON_BASE} ${isActive ? CONSTANTS.CLASSES.BUTTON_ACTIVE : CONSTANTS.CLASSES.BUTTON_INACTIVE}`;
  };

  return (
    <Card className="border border-gray-100 bg-white shadow-lg">
      <CardBody className="p-6">
        <h2 className="mb-6 text-2xl font-bold text-[#0B1F3A]">{CONSTANTS.TEXT.TITLE}</h2>

        {/* Payment Type Tabs */}
        <div className="mb-6 flex gap-3">
          <button className={getButtonClasses(paymentType === 'one-time')} onClick={() => handlePaymentTypeChange('one-time')} type="button">
            {CONSTANTS.TEXT.PAYMENT_TYPES.ONE_TIME}
          </button>
          <button className={getButtonClasses(paymentType === 'monthly')} onClick={() => handlePaymentTypeChange('monthly')} type="button">
            {CONSTANTS.TEXT.PAYMENT_TYPES.MONTHLY}
          </button>
        </div>

        {/* Amount Buttons */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {predefinedAmounts.map((value) => (
            <button key={value} className={getButtonClasses(amount === value)} onClick={() => handleAmountChange(value)} type="button">
              {currency} {value}
            </button>
          ))}
        </div>

        {/* Custom Amount Input */}
        <input
          type="text"
          placeholder={`${currency} ${CONSTANTS.TEXT.CUSTOM_AMOUNT_PLACEHOLDER}`}
          className={CONSTANTS.CLASSES.INPUT}
          onChange={handleCustomAmountChange}
          value={!predefinedAmounts.includes(amount) ? amount : ''}
        />

        {/* Comment Checkbox */}
        <div className="mb-6">
          <label className="flex cursor-pointer items-center gap-3 text-gray-600">
            <input type="checkbox" checked={showComment} onChange={handleCommentChange} className={CONSTANTS.CLASSES.CHECKBOX} />
            {CONSTANTS.TEXT.COMMENT_LABEL}
          </label>
        </div>

        {/* Next Button */}
        <button className={CONSTANTS.CLASSES.NEXT_BUTTON} type="button">
          {CONSTANTS.TEXT.NEXT_BUTTON}
        </button>
      </CardBody>
    </Card>
  );
};
