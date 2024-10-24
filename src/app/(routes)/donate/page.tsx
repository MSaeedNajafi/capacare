'use client';

import { useState } from 'react';
import { Section } from '@/components/section';

const Donation = () => {
  const [paymentType, setPaymentType] = useState('one-time');
  const [amount, setAmount] = useState('');
  const [showComment, setShowComment] = useState(false);

  return (
    <Section verticalPadding={false}>
      <div className="pb-16 pt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div>
            {/* PayPal Card */}
            <div className="mb-6 rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold">PayPal</h2>

              {/* Payment Type Tabs */}
              <div className="mb-4 flex gap-2">
                <button
                  className={`w-full cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
                  ${paymentType === 'one-time' ? 'bg-slate-100' : 'bg-transparent'}`}
                  onClick={() => setPaymentType('one-time')}
                >
                  One-time
                </button>
                <button
                  className={`w-full cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
                  ${paymentType === 'monthly' ? 'bg-slate-100' : 'bg-transparent'}`}
                  onClick={() => setPaymentType('monthly')}
                >
                  Monthly
                </button>
              </div>

              {/* Amount Buttons */}
              <div className="mb-4 grid grid-cols-3 gap-2">
                {['10', '50', '100'].map((value) => (
                  <button
                    key={value}
                    className={`cursor-pointer rounded-md border border-slate-200 px-4 py-2 transition-colors
                    ${amount === value ? 'bg-slate-100' : 'bg-transparent'}`}
                    onClick={() => setAmount(value)}
                  >
                    € {value}
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <input
                type="text"
                placeholder="€ Custom Amount"
                className="mt-4 w-full rounded-md border border-slate-200 px-4 py-2"
                onChange={(e) => setAmount(e.target.value)}
              />

              {/* Comment Checkbox */}
              <div className="mt-4">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={showComment} onChange={(e) => setShowComment(e.target.checked)} />
                  Write us a comment
                </label>
              </div>

              {/* Next Button */}
              <button className="mt-4 w-full cursor-pointer rounded-md bg-red-500 py-3 text-white">Next</button>
            </div>

            {/* Bank Transfer Card */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold">Bank transfer:</h2>

              {/* Norway Details */}
              <div className="mb-6">
                <h3 className="mb-2 font-bold">CapaCare Norway</h3>
                <div className="text-sm">
                  <p>Account number: 1503.03.69642</p>
                  <p>IBAN: NO6515030369642</p>
                  <p>BIC (Swift-address): DNBANOKXXXX</p>
                </div>
              </div>

              <hr className="my-4 border-t border-slate-200" />

              {/* Netherlands Details */}
              <div>
                <h3 className="mb-2 font-bold">CapaCare Netherlands</h3>
                <div className="text-sm">
                  <p>IBAN: NL12TRIO0320099628</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="flex h-96 items-center justify-center rounded-lg bg-slate-100 shadow-sm">
            <img src="/placeholders/dummy-hero-1.jpg" alt="placeholder" className="h-full w-full rounded-lg object-cover" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Donation;
