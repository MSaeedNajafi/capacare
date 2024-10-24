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
    <Card className="border border-gray-100 bg-white shadow-md">
      <CardBody className="p-6">
        <h2 className="mb-6 text-2xl font-bold text-[#0B1F3A]">Payment</h2>

        {/* Payment Type Tabs */}
        <div className="mb-6 flex gap-3">
          <button
            className={`w-full cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all
            ${
              paymentType === 'one-time'
                ? 'border-[#D84A4A] bg-[#D84A4A]/5 text-[#D84A4A]'
                : 'border-gray-200 bg-white text-gray-600 hover:border-[#0B1F3A]/20'
            }`}
            onClick={() => handlePaymentTypeChange('one-time')}
            type="button"
          >
            One-time
          </button>
          <button
            className={`w-full cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all
            ${
              paymentType === 'monthly'
                ? 'border-[#D84A4A] bg-[#D84A4A]/5 text-[#D84A4A]'
                : 'border-gray-200 bg-white text-gray-600 hover:border-[#0B1F3A]/20'
            }`}
            onClick={() => handlePaymentTypeChange('monthly')}
            type="button"
          >
            Monthly
          </button>
        </div>

        {/* Amount Buttons */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {predefinedAmounts.map((value) => (
            <button
              key={value}
              className={`cursor-pointer rounded-lg border-2 px-4 py-3 font-medium transition-all
              ${
                amount === value
                  ? 'border-[#D84A4A] bg-[#D84A4A]/5 text-[#D84A4A]'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-[#0B1F3A]/20'
              }`}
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
          className="mb-6 w-full rounded-lg border-2 border-gray-200 px-4 py-3 transition-all placeholder:text-gray-400 focus:border-[#0B1F3A]/20 focus:outline-none"
          onChange={handleCustomAmountChange}
          value={!predefinedAmounts.includes(amount) ? amount : ''}
        />

        {/* Comment Checkbox */}
        <div className="mb-6">
          <label className="flex cursor-pointer items-center gap-3 text-gray-600">
            <input
              type="checkbox"
              checked={showComment}
              onChange={handleCommentChange}
              className="h-5 w-5 rounded border-gray-300 text-[#D84A4A] focus:ring-[#D84A4A]"
            />
            Write us a comment
          </label>
        </div>

        {/* Next Button */}
        <button className="w-full cursor-pointer rounded-lg bg-[#D84A4A] py-4 font-medium text-white transition-all hover:bg-[#0B1F3A]" type="button">
          Next
        </button>
      </CardBody>
    </Card>
  );
};
