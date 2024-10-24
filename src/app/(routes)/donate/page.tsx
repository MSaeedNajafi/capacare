'use client';

import { Section } from '@/components/section';
import { Payment, PaymentType } from './payment';

const Donation = () => {
  const handleAmountChange = (amount: string): void => {
    // Handle amount change
    console.log('Amount changed:', amount);
  };

  const handlePaymentTypeChange = (type: PaymentType): void => {
    // Handle payment type change
    console.log('Payment type changed:', type);
  };

  const handleCommentChange = (showComment: boolean): void => {
    // Handle comment visibility change
    console.log('Comment visibility changed:', showComment);
  };

  return (
    <Section verticalPadding={false}>
      <div className="pb-16 pt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div>
            <Payment
              onAmountChange={handleAmountChange}
              onPaymentTypeChange={handlePaymentTypeChange}
              onCommentChange={handleCommentChange}
              initialPaymentType="one-time"
              predefinedAmounts={['10', '50', '100']}
              currency="€"
            />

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
