'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';

const CONTENT = {
  STATES: {
    LOADING: {
      TITLE: 'Processing your donation...',
      DESCRIPTION: 'Please wait while we confirm your donation.',
    },
    ERROR: {
      TITLE: 'There was a problem processing your donation',
      DESCRIPTION: 'Please contact support if you believe this is an error.',
    },
    SUCCESS: {
      TITLE: 'Thank you for your support!',
      DESCRIPTION: 'Your generous donation will help us empower change and transform lives.',
      EMAIL_PREFIX: 'Confirmation sent to:',
    },
  },
  BUTTON: {
    HOME: 'Return to Home',
  },
};

type Status = 'loading' | 'success' | 'error';

type SessionStatus = {
  status: string;
  customer_email?: string;
  payment_status: string;
};

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState<Status>('loading');
  const [sessionData, setSessionData] = useState<SessionStatus | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      return;
    }

    const checkStatus = async () => {
      try {
        const response = await fetch(`/api/checkout-session?session_id=${sessionId}`);
        if (!response.ok) throw new Error('Network response was not ok');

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

  const getStatusLabelClassName = (currentStatus: Status): string => {
    const baseClasses = 'mb-2 uppercase tracking-wider';
    const statusClasses = {
      loading: 'text-yellow-500',
      error: 'text-primary-500',
      success: 'text-success-500',
    };
    return `${baseClasses} ${statusClasses[currentStatus]}`;
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Processing
            </Text>
            <div className="mb-6 flex justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
            </div>
            <Text variant="h4">{CONTENT.STATES.LOADING.TITLE}</Text>
            <Text variant="p" className="mb-6">
              {CONTENT.STATES.LOADING.DESCRIPTION}
            </Text>
          </>
        );

      case 'error':
        return (
          <>
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Error
            </Text>
            <Text variant="h4">{CONTENT.STATES.ERROR.TITLE}</Text>
            <Text variant="p" className="mb-6">
              {CONTENT.STATES.ERROR.DESCRIPTION}
            </Text>
            <Button onClick={() => (window.location.href = '/')}>{CONTENT.BUTTON.HOME}</Button>
          </>
        );

      case 'success':
        return (
          <>
            <Text className={getStatusLabelClassName(status)}>Success</Text>
            <Text variant="h4">{CONTENT.STATES.SUCCESS.TITLE}</Text>
            <Text variant="p" className="mb-6">
              {CONTENT.STATES.SUCCESS.DESCRIPTION}
            </Text>
            {sessionData?.customer_email && (
              <div className="mb-8 rounded-lg bg-danger-500 p-4 text-white">
                <Text variant="p" className="mb-1">
                  <Text variant="span" className="text-primary-400">
                    {CONTENT.STATES.SUCCESS.EMAIL_PREFIX}
                  </Text>
                </Text>
                <Text variant="p">{sessionData.customer_email}</Text>
              </div>
            )}
            <Button onClick={() => (window.location.href = '/')}>{CONTENT.BUTTON.HOME}</Button>
          </>
        );
    }
  };

  return (
    <div className="p-6">
      <div className="container mx-auto my-10 flex max-w-4xl flex-col items-center justify-center">
        <Card className="w-full overflow-hidden border border-gray-100 bg-white shadow-lg">
          <CardBody className="p-8">{renderContent()}</CardBody>
        </Card>
      </div>
    </div>
  );
}
