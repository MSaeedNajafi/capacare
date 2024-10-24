'use client';

import { useState, ChangeEvent } from 'react';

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

export const Payment = ({
  onAmountChange,
  onPaymentTypeChange,
  onCommentChange,
  initialPaymentType = 'one-time',
  initialAmount = '',
  predefinedAmounts = ['10', '50', '100'],
  currency = '€',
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

  return (
    <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold">Payment</h2>

      {/* Payment Type Tabs */}
      <div className="mb-4 flex gap-2">
        <button
          className={`w-full cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
          ${paymentType === 'one-time' ? 'bg-slate-100' : 'bg-transparent'}`}
          onClick={() => handlePaymentTypeChange('one-time')}
          type="button"
        >
          One-time
        </button>
        <button
          className={`w-full cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
          ${paymentType === 'monthly' ? 'bg-slate-100' : 'bg-transparent'}`}
          onClick={() => handlePaymentTypeChange('monthly')}
          type="button"
        >
          Monthly
        </button>
      </div>

      {/* Amount Buttons */}
      <div className="mb-4 grid grid-cols-3 gap-2">
        {predefinedAmounts.map((value) => (
          <button
            key={value}
            className={`cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
            ${amount === value ? 'bg-slate-100' : 'bg-transparent'}`}
            onClick={() => handleAmountChange(value)}
            type="button"
          >
            {currency} {value}
          </button>
        ))}
      </div>

      {/* Custom Amount Input */}
      <input
        type="text"
        placeholder={`${currency} Custom Amount`}
        className="mt-4 w-full rounded-md border border-slate-200 px-4 py-2"
        onChange={handleCustomAmountChange}
        value={!predefinedAmounts.includes(amount) ? amount : ''}
      />

      {/* Comment Checkbox */}
      <div className="mt-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showComment} onChange={handleCommentChange} />
          Write us a comment
        </label>
      </div>

      {/* Next Button */}
      <button className="mt-4 w-full cursor-pointer rounded-md bg-red-500 py-3 text-white" type="button">
        Next
      </button>
    </div>
  );
};
