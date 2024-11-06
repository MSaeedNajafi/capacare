'use client';

import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { Text } from '@/components/common/text';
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
  MODAL_CONFIG: {
    SCROLL: 'inside' as const,
    ARIA_BASE: 'payment-modal',
  },
};

const STYLES = {
  MODAL: {
    CONTAINER: 'border border-gray-100 bg-white shadow-lg mt-16 md:mt-32',
    HEADER: 'text-2xl font-bold text-[#0B1F3A] px-6 pt-6 border-b-0',
    BODY: 'px-6 py-6',
    FOOTER: 'px-6 pb-6 pt-2 border-t-0',
  },
  CONTENT: {
    LOADER: 'flex items-center justify-center py-8 text-gray-600',
    ERROR: 'rounded-lg border-2 border-red-100 bg-red-50 p-4 text-center text-red-500',
    CHECKOUT: 'rounded-lg border-2 border-gray-200 bg-white p-4',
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
      return <div className={STYLES.CONTENT.ERROR}>{texts.failedText}</div>;
    }

    return (
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
        <EmbeddedCheckout className={STYLES.CONTENT.CHECKOUT} />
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
        base: STYLES.MODAL.CONTAINER,
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader id="payment-modal-title" className={STYLES.MODAL.HEADER}>
              {texts.title}
            </ModalHeader>

            <ModalBody className={STYLES.MODAL.BODY}>{renderContent()}</ModalBody>

            <ModalFooter className={STYLES.MODAL.FOOTER}>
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
