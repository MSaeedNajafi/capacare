import { Button } from '@nextui-org/react';
import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientSecret: string | null;
  stripePromise: Promise<any>;
  isLoading: boolean;
  texts: {
    title: string;
    loadingText: string;
    failedText: string;
    cancelButton: string;
  };
}

export const CheckoutModal = ({ isOpen, onClose, clientSecret, stripePromise, isLoading, texts }: CheckoutModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="5xl" scrollBehavior="inside" aria-labelledby="payment-modal-title">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader id="payment-modal-title" className="text-xl font-semibold">
              {texts.title}
            </ModalHeader>
            <ModalBody className="py-6">
              {isLoading ? (
                <div className="py-4 text-center">{texts.loadingText}</div>
              ) : clientSecret ? (
                <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
                  <EmbeddedCheckout className="max-h-[55dvh]" />
                </EmbeddedCheckoutProvider>
              ) : (
                <div className="py-4 text-center">{texts.failedText}</div>
              )}
            </ModalBody>
            <ModalFooter>
              <Button color="secondary" variant="flat" onPress={onClose}>
                {texts.cancelButton}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
