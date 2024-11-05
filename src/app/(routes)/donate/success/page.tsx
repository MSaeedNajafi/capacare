'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardBody } from '@nextui-org/react';

const CONSTANTS = {
  TEXT: {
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
        TITLE: 'Thank You for Your Support!',
        DESCRIPTION: 'Your generous donation will help us empower change and transform lives.',
        EMAIL_PREFIX: 'Confirmation sent to:',
      },
    },
    BUTTON: {
      HOME: 'Return to Home',
    },
  },
  CLASSES: {
    PAGE_CONTAINER: 'p-6',
    CONTAINER: 'my-10 container mx-auto flex max-w-4xl flex-col items-center justify-center',
    STATUS_LABEL: {
      BASE: 'mb-2 font-medium uppercase tracking-wider',
      SUCCESS: 'text-success-500',
      ERROR: 'text-primary-500',
      LOADING: 'text-yellow-500',
    },
    CARD: 'w-full overflow-hidden border border-gray-100 bg-white shadow-lg',
    CARD_BODY: 'p-8',
    TITLE: {
      BASE: 'mb-4 text-2xl font-bold',
      LOADING: 'text-[#14213D]',
      ERROR: 'text-[#D84A4A]',
      SUCCESS: 'text-[#14213D]',
    },
    DESCRIPTION: 'mb-6 text-gray-600',
    EMAIL_CONTAINER: 'mb-8 rounded-lg bg-[#14213D] p-4 text-white',
    EMAIL_LABEL: 'text-[#D84A4A]',
    EMAIL: 'font-medium',
    BUTTON: `w-full cursor-pointer rounded-lg bg-[#D84A4A] px-6 py-4 
             font-medium text-white transition-all hover:bg-[#C43A3A]`,
    SPINNER: `h-12 w-12 animate-spin rounded-full border-4 
             border-[#D84A4A] border-t-transparent`,
  },
};

type Status = 'loading' | 'success' | 'error';
type StatusUpper = 'LOADING' | 'SUCCESS' | 'ERROR';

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

  const getTitleClassName = (currentStatus: Status) => {
    const statusClassMap: Record<Status, string> = {
      loading: CONSTANTS.CLASSES.TITLE.LOADING,
      error: CONSTANTS.CLASSES.TITLE.ERROR,
      success: CONSTANTS.CLASSES.TITLE.SUCCESS,
    };
    return `${CONSTANTS.CLASSES.TITLE.BASE} ${statusClassMap[currentStatus]}`;
  };

  const getStatusLabelClassName = (currentStatus: Status) => {
    const statusClassMap: Record<Status, string> = {
      loading: CONSTANTS.CLASSES.STATUS_LABEL.LOADING,
      error: CONSTANTS.CLASSES.STATUS_LABEL.ERROR,
      success: CONSTANTS.CLASSES.STATUS_LABEL.SUCCESS,
    };
    return `${CONSTANTS.CLASSES.STATUS_LABEL.BASE} ${statusClassMap[currentStatus]}`;
  };

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <>
            <p className={getStatusLabelClassName(status)}>Processing</p>
            <div className="mb-6 flex justify-center">
              <div className={CONSTANTS.CLASSES.SPINNER} />
            </div>
            <h2 className={getTitleClassName(status)}>{CONSTANTS.TEXT.STATES.LOADING.TITLE}</h2>
            <p className={CONSTANTS.CLASSES.DESCRIPTION}>{CONSTANTS.TEXT.STATES.LOADING.DESCRIPTION}</p>
          </>
        );

      case 'error':
        return (
          <>
            <p className={getStatusLabelClassName(status)}>Error</p>
            <h2 className={getTitleClassName(status)}>{CONSTANTS.TEXT.STATES.ERROR.TITLE}</h2>
            <p className={CONSTANTS.CLASSES.DESCRIPTION}>{CONSTANTS.TEXT.STATES.ERROR.DESCRIPTION}</p>
            <button onClick={() => (window.location.href = '/')} className={CONSTANTS.CLASSES.BUTTON}>
              {CONSTANTS.TEXT.BUTTON.HOME}
            </button>
          </>
        );

      case 'success':
        return (
          <>
            <p className={getStatusLabelClassName(status)}>Success</p>
            <h2 className={getTitleClassName(status)}>{CONSTANTS.TEXT.STATES.SUCCESS.TITLE}</h2>
            <p className={CONSTANTS.CLASSES.DESCRIPTION}>{CONSTANTS.TEXT.STATES.SUCCESS.DESCRIPTION}</p>
            {sessionData?.customer_email && (
              <div className={CONSTANTS.CLASSES.EMAIL_CONTAINER}>
                <p className="mb-1 text-sm">
                  <span className={CONSTANTS.CLASSES.EMAIL_LABEL}>{CONSTANTS.TEXT.STATES.SUCCESS.EMAIL_PREFIX}</span>
                </p>
                <p className={CONSTANTS.CLASSES.EMAIL}>{sessionData.customer_email}</p>
              </div>
            )}
            <button onClick={() => (window.location.href = '/')} className={CONSTANTS.CLASSES.BUTTON}>
              {CONSTANTS.TEXT.BUTTON.HOME}
            </button>
          </>
        );
    }
  };

  return (
    <div className={CONSTANTS.CLASSES.PAGE_CONTAINER}>
      <div className={CONSTANTS.CLASSES.CONTAINER}>
        <Card className={CONSTANTS.CLASSES.CARD}>
          <CardBody className={CONSTANTS.CLASSES.CARD_BODY}>{renderContent()}</CardBody>
        </Card>
      </div>
    </div>
  );
}
