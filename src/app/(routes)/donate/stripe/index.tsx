'use client';

import { Button } from '@nextui-org/react';
import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useCallback, useState } from 'react';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? '');

export function ProButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const createCheckoutSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/donate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: 1000,
          currency: 'usd',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setClientSecret(data.client_secret);
    } catch (error) {
      console.error('Error creating checkout session:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    createCheckoutSession();
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset client secret after modal is closed
    setTimeout(() => {
      setClientSecret(null);
    }, 100); // Small delay to ensure modal transition completes
  };

  return (
    <>
      <Button color="primary" onClick={handleOpen}>
        Make Payment
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose} size="5xl" scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="text-xl font-semibold">Pro Membership</ModalHeader>
              <ModalBody className="py-6">
                {isLoading ? (
                  <div className="py-4 text-center">Loading checkout...</div>
                ) : clientSecret ? (
                  <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
                    <EmbeddedCheckout className="max-h-[80dvh]" />
                  </EmbeddedCheckoutProvider>
                ) : (
                  <div className="py-4 text-center">Failed to load checkout</div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button
                  color="secondary"
                  variant="flat"
                  onPress={() => {
                    onClose();
                    handleClose();
                  }}
                >
                  Cancel Payment
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
