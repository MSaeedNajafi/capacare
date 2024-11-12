'use client';

import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { Button } from '@/components/common/button';

const CONTENT = {
  TEXT: {
    DEFAULT: {
      TITLE: 'Complete Your Payment',
      LOADING: 'Preparing your checkout...',
      FAILED: 'Failed to load checkout. Please try again.',
      CANCEL: 'Cancel',
    },
  },
};

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientSecret: string | null;
  stripePromise: Promise<any>;
  isLoading: boolean;
  texts?: {
    title?: string;
    loadingText?: string;
    failedText?: string;
    cancelButton?: string;
  };
}

export const CheckoutModal = ({ isOpen, onClose, clientSecret, stripePromise, texts: customTexts }: CheckoutModalProps) => {
  const texts = {
    title: customTexts?.title ?? CONTENT.TEXT.DEFAULT.TITLE,
    loadingText: customTexts?.loadingText ?? CONTENT.TEXT.DEFAULT.LOADING,
    failedText: customTexts?.failedText ?? CONTENT.TEXT.DEFAULT.FAILED,
    cancelButton: customTexts?.cancelButton ?? CONTENT.TEXT.DEFAULT.CANCEL,
  };

  const renderContent = () => {
    if (!clientSecret) {
      return <div className="rounded-lg border-2 border-red-100 bg-primary-500 p-4 text-center text-primary-500">{texts.failedText}</div>;
    }

    return (
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
        <EmbeddedCheckout className="rounded-lg border-2 border-gray-200 bg-white p-4" />
      </EmbeddedCheckoutProvider>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      scrollBehavior="inside"
      aria-labelledby="payment-modal-title"
      classNames={{
        base: 'border border-gray-100 bg-white shadow-lg mt-16 md:mt-32',
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader id="payment-modal-title" className="border-b-0 px-6 pt-6 text-2xl font-bold text-black">
              {texts.title}
            </ModalHeader>

            <ModalBody className="px-6 py-6">{renderContent()}</ModalBody>

            <ModalFooter className="border-t-0 px-6 pb-6 pt-2">
              <Button onClick={onClose} aria-label={texts.cancelButton}>
                {texts.cancelButton}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
