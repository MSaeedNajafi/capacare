'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

type SessionStatus = {
  status: string;
  customer_email?: string;
  payment_status: string;
};

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [sessionData, setSessionData] = useState<SessionStatus | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    const checkStatus = async () => {
      try {
        const response = await fetch(`/api/checkout-session?session_id=${sessionId}`);

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setSessionData(data);
        setStatus(data.payment_status === 'paid' ? 'success' : 'error');
      } catch (error) {
        console.error('Error:', error);
        setStatus('error');
      }
    };

    checkStatus();
  }, [sessionId]);

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="p-6 text-center">
          <h2 className="mb-2 text-xl font-semibold">Processing your payment...</h2>
          <p className="text-gray-600">Please wait while we confirm your payment.</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="p-6 text-center">
          <h2 className="mb-2 text-xl font-semibold text-red-600">There was a problem processing your payment</h2>
          <p className="mb-4 text-gray-600">Please contact support if you believe this is an error.</p>
          <button onClick={() => (window.location.href = '/')} className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="p-6 text-center">
        <h2 className="mb-2 text-2xl font-semibold text-green-600">Payment Successful!</h2>
        <p className="mb-4 text-gray-600">Thank you for your purchase. You will receive a confirmation email shortly.</p>
        {sessionData?.customer_email && <p className="mb-4 text-sm text-gray-500">Confirmation sent to: {sessionData.customer_email}</p>}
        <button onClick={() => (window.location.href = '/')} className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600">
          Return to Home
        </button>
      </div>
    </div>
  );
}
