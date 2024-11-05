'use client';

import { Button } from '@nextui-org/react';
import { Modal, ModalContent, ModalHeader, ModalFooter, ModalBody } from '@nextui-org/react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import { useCallback, useState } from 'react';

// Initialize stripe outside component to avoid recreating
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? '');

export function ProButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  const createCheckoutSession = useCallback(async () => {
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
    }
  }, []);

  const handleOpen = async () => {
    setIsOpen(true);
    await createCheckoutSession();
  };

  return (
    <>
      <Button color="primary" onClick={handleOpen}>
        Make Payment
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="5xl" scrollBehavior="inside">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="text-xl font-semibold">Pro Membership</ModalHeader>
              <ModalBody className="py-6">
                {clientSecret && (
                  <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
                    <EmbeddedCheckout className="max-h-[80dvh]" />
                  </EmbeddedCheckoutProvider>
                )}
              </ModalBody>
              <ModalFooter>
                <Button color="secondary" variant="flat" onPress={onClose}>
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
