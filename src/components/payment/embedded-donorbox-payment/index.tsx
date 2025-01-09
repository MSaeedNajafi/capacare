/**
 * EmbeddedDonorboxPayment Component - A modal-based donation interface using Donorbox.
 * Features:
 * - Responsive modal dialog for donation form display
 * - Country-specific form rendering support
 * - Customizable styling through NextUI components
 * - Mobile-friendly design
 * - Accessible modal interactions
 * - Server-side rendering support with client-side hydration
 * - Clean separation of form selection logic
 *
 * @component
 * @prop {string} [country] - Optional two-letter country code to determine which Donorbox form to display
 *   - 'NL': Shows Netherlands-specific donation form
 *   - undefined/others: Shows international donation form
 *
 * Key Behaviors:
 * - Initial card display with donation button
 * - Modal trigger with animation
 * - Responsive modal sizing
 * - Country-based form selection
 * - Graceful fallback to international form
 */

'use client';

import { useState } from 'react';
import { Card, CardBody, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { InternationalDonorboxForm, NLDonorboxForm } from '@/components/payment/donorbox/donorbox-form';

interface EmbeddedDonorboxPaymentProps {
  country?: string;
}

export const EmbeddedDonorboxPayment = ({ country }: EmbeddedDonorboxPaymentProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <Card className="bg-white" shadow="md">
        <CardBody className="p-6">
          <Text variant="h4" className="mb-6">
            Donate with Donorbox
          </Text>
          <Text className="mb-6 text-gray-600">Click the button below to make a donation through Donorbox</Text>
          <Button onClick={handleOpenModal} className="w-full">
            Donate Now
          </Button>
        </CardBody>
      </Card>
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        size="5xl"
        scrollBehavior="outside"
        classNames={{
          base: 'border border-gray-100 bg-white shadow-lg mt-8 md:mt-32 max-w-[95vw] mx-auto',
          wrapper: 'max-w-[95vw] mx-auto md:max-w-[85vw] lg:max-w-[75vw]',
          body: 'p-0',
        }}
      >
        <ModalContent>
          <ModalHeader className="border-b border-gray-200 px-6 pt-6 text-2xl font-bold">Make a Donation</ModalHeader>
          <ModalBody className="px-6 pb-0 pt-6">
            <div className="flex w-full justify-center">
              <DonorboxFormSelector country={country} />
            </div>
          </ModalBody>
          <ModalFooter className="flex justify-end border-t border-gray-200 px-6 py-4">
            <Button onClick={handleCloseModal} className="px-6">
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

const DonorboxFormSelector = ({ country }: { country?: string }) => {
  switch (country?.toUpperCase()) {
    case 'NL':
      return <NLDonorboxForm />;
    // Add more cases here for other countries
    // case 'DE':
    //   return <DEDonorboxForm />;
    default:
      return <InternationalDonorboxForm />;
  }
};
