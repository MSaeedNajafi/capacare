'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { frontendClient } from '@/lib/sanity/frontend-client';

const LOADING_CONTENT = {
  TITLE: 'Processing your donation...',
  DESCRIPTION: 'Please wait while we confirm your donation.',
};

const successPageQuery = `*[_type == "stripe-success-page"][0] {
  states {
    error {
      title,
      description
    },
    success {
      title,
      description,
      emailPrefix
    }
  },
  button {
    home
  }
}`;

type Status = 'loading' | 'success' | 'error';

type SessionStatus = {
  status: string;
  customer_email?: string;
  payment_status: string;
};

type SuccessPageContent = {
  states: {
    error: {
      title: string;
      description: string;
    };
    success?: {
      title?: string;
      description?: string;
      emailPrefix?: string;
    };
  };
  button: {
    home: string;
  };
};

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState<Status>('loading');
  const [sessionData, setSessionData] = useState<SessionStatus | null>(null);
  const [content, setContent] = useState<SuccessPageContent | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const pageContent = await frontendClient.fetch(successPageQuery);
        setContent(pageContent);
      } catch (error) {
        console.error('Error fetching content:', error);
      }
    };

    fetchContent();
  }, []);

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
    const baseClasses = 'mb-4 text-sm font-bold uppercase tracking-wider';
    const statusClasses = {
      loading: 'text-warning-500',
      error: 'text-primary-500',
      success: 'text-success-500',
    };
    return `${baseClasses} ${statusClasses[currentStatus]}`;
  };

  if (!content) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  const renderContent = () => {
    switch (status) {
      case 'loading':
        return (
          <div className="text-center">
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Processing
            </Text>
            <div className="mb-8 flex justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
            </div>
            <Text variant="h4" className="mb-4 text-2xl font-bold text-danger-500">
              {LOADING_CONTENT.TITLE}
            </Text>
            <Text variant="p" className="text-lg text-foreground-500">
              {LOADING_CONTENT.DESCRIPTION}
            </Text>
          </div>
        );

      case 'error':
        return (
          <div className="text-center">
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Error
            </Text>
            <Text variant="h4" className="mb-4 text-2xl font-bold text-danger-500">
              {content.states.error.title}
            </Text>
            <Text variant="p" className="mb-8 text-lg text-foreground-500">
              {content.states.error.description}
            </Text>
            <div className="flex justify-center">
              <Button
                onClick={() => (window.location.href = '/')}
                className="w-full bg-primary-500 px-8 py-3 text-white hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              >
                {content.button.home}
              </Button>
            </div>
          </div>
        );

      case 'success':
        const successContent = content.states.success;
        return (
          <div className="text-center">
            <Text variant="p" className={getStatusLabelClassName(status)}>
              Success
            </Text>
            {successContent?.title && (
              <Text variant="h4" className="mb-4 text-2xl font-bold text-danger-500">
                {successContent.title}
              </Text>
            )}
            {successContent?.description && (
              <Text variant="p" className="mb-8 text-lg text-foreground-500">
                {successContent.description}
              </Text>
            )}
            {successContent?.emailPrefix && sessionData?.customer_email && (
              <div className="mb-8 rounded-lg bg-default-100 p-6">
                <Text variant="p" className="mb-2 text-sm font-medium text-foreground-500">
                  {successContent.emailPrefix}
                </Text>
                <Text variant="p" className="text-lg font-bold text-danger-500">
                  {sessionData.customer_email}
                </Text>
              </div>
            )}
            <Button
              onClick={() => (window.location.href = '/')}
              className="w-full bg-primary-500 px-8 py-3 text-white hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              {content.button.home}
            </Button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-default-50 p-6">
      <div className="container mx-auto my-10 max-w-2xl">
        <Card className="overflow-hidden border-none bg-white shadow-lg">
          <CardBody className="p-8 md:p-12">{renderContent()}</CardBody>
        </Card>
      </div>
    </div>
  );
}
