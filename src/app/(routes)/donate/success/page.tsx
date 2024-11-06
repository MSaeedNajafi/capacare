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

const STYLES = {
  PAGE_CONTAINER: 'p-6',
  CONTAINER: 'my-10 container mx-auto flex max-w-4xl flex-col items-center justify-center',
  STATUS_LABEL: {
    BASE: 'mb-2 uppercase tracking-wider',
    SUCCESS: 'text-success-500',
    ERROR: 'text-primary-500',
    LOADING: 'text-yellow-500',
  },
  CARD: 'w-full overflow-hidden border border-gray-100 bg-white shadow-lg',
  CARD_BODY: 'p-8',
  DESCRIPTION: 'mb-6',
  EMAIL_CONTAINER: 'mb-8 rounded-lg bg-[#14213D] p-4 text-white',
  EMAIL_LABEL: 'text-primary-400',
  SPINNER_CONTAINER: 'mb-6 flex justify-center',
  SPINNER: `h-12 w-12 animate-spin rounded-full border-4 
             border-[#D84A4A] border-t-transparent`,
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

  const getStatusLabelClassName = (currentStatus: Status) => {
    const statusClassMap: Record<Status, string> = {
      loading: STYLES.STATUS_LABEL.LOADING,
      error: STYLES.STATUS_LABEL.ERROR,
      success: STYLES.STATUS_LABEL.SUCCESS,
    };
    return `${STYLES.STATUS_LABEL.BASE} ${statusClassMap[currentStatus]}`;
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Processing
            </Text>
            <div className={STYLES.SPINNER_CONTAINER}>
              <div className={STYLES.SPINNER} />
            </div>
            <Text variant="h4">{CONTENT.STATES.LOADING.TITLE}</Text>
            <Text variant="p" className={STYLES.DESCRIPTION}>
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
            <Text variant="p" className={STYLES.DESCRIPTION}>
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
            <Text variant="p" className={STYLES.DESCRIPTION}>
              {CONTENT.STATES.SUCCESS.DESCRIPTION}
            </Text>
            {sessionData?.customer_email && (
              <div className={STYLES.EMAIL_CONTAINER}>
                <Text variant="p" className="mb-1">
                  <Text variant="span" className={STYLES.EMAIL_LABEL}>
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
    <div className={STYLES.PAGE_CONTAINER}>
      <div className={STYLES.CONTAINER}>
        <Card className={STYLES.CARD}>
          <CardBody className={STYLES.CARD_BODY}>{renderContent()}</CardBody>
        </Card>
      </div>
    </div>
  );
}
