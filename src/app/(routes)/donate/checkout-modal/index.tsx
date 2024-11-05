'use client';

import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';

const CONSTANTS = {
  TEXT: {
    DEFAULT: {
      TITLE: 'Complete Your Payment',
      LOADING: 'Preparing your checkout...',
      FAILED: 'Failed to load checkout. Please try again.',
      CANCEL: 'Cancel',
    },
  },
  CLASSES: {
    MODAL: {
      CONTAINER: 'border border-gray-100 bg-white shadow-lg mt-16 md:mt-36',
      HEADER: 'text-2xl font-bold text-[#0B1F3A] px-6 pt-6 border-b-0',
      BODY: 'px-6 py-6',
      FOOTER: 'px-6 pb-6 pt-2 border-t-0',
    },
    CONTENT: {
      LOADER: 'flex items-center justify-center py-8 text-gray-600',
      ERROR: 'rounded-lg border-2 border-red-100 bg-red-50 p-4 text-center text-red-500',
      CHECKOUT: 'rounded-lg border-2 border-gray-200 bg-white p-4',
    },
    BUTTON: {
      CANCEL: `cursor-pointer rounded-lg border-2 border-gray-200 
               bg-white px-4 py-3 font-medium text-gray-600 
               transition-all hover:border-[#0B1F3A]/20`,
    },
  },
  MODAL_CONFIG: {
    SIZE: '5xl',
    SCROLL: 'inside' as const,
    ARIA_BASE: 'payment-modal',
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

export const CheckoutModal = ({ isOpen, onClose, clientSecret, stripePromise, isLoading, texts: customTexts }: CheckoutModalProps) => {
  // Merge default texts with custom texts
  const texts = {
    title: customTexts?.title ?? CONSTANTS.TEXT.DEFAULT.TITLE,
    loadingText: customTexts?.loadingText ?? CONSTANTS.TEXT.DEFAULT.LOADING,
    failedText: customTexts?.failedText ?? CONSTANTS.TEXT.DEFAULT.FAILED,
    cancelButton: customTexts?.cancelButton ?? CONSTANTS.TEXT.DEFAULT.CANCEL,
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={CONSTANTS.CLASSES.CONTENT.LOADER}>
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent"></div>
            <span className="text-gray-600">{texts.loadingText}</span>
          </div>
        </div>
      );
    }

    if (!clientSecret) {
      return <div className={CONSTANTS.CLASSES.CONTENT.ERROR}>{texts.failedText}</div>;
    }

    return (
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
        <EmbeddedCheckout className={CONSTANTS.CLASSES.CONTENT.CHECKOUT} />
      </EmbeddedCheckoutProvider>
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="5xl"
      scrollBehavior={CONSTANTS.MODAL_CONFIG.SCROLL}
      aria-labelledby={`${CONSTANTS.MODAL_CONFIG.ARIA_BASE}-title`}
      classNames={{
        base: CONSTANTS.CLASSES.MODAL.CONTAINER,
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader id={`${CONSTANTS.MODAL_CONFIG.ARIA_BASE}-title`} className={CONSTANTS.CLASSES.MODAL.HEADER}>
              {texts.title}
            </ModalHeader>

            <ModalBody className={CONSTANTS.CLASSES.MODAL.BODY}>{renderContent()}</ModalBody>

            <ModalFooter className={CONSTANTS.CLASSES.MODAL.FOOTER}>
              <button onClick={onClose} className={CONSTANTS.CLASSES.BUTTON.CANCEL} aria-label={texts.cancelButton}>
                {texts.cancelButton}
              </button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
