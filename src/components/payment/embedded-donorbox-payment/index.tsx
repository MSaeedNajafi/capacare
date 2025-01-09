/**
 * EmbeddedDonorboxPayment Component - A payment option for Donorbox integration
 * Features:
 * - Card-based layout using NextUI components
 * - Modal integration for Donorbox form
 * - Customizable payment messaging
 * - Responsive design
 * - Accessible button and modal implementation
 */

'use client';

import { useState } from 'react';
import { Card, CardBody, Modal, ModalContent, ModalHeader, ModalBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { PaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';
import NLDonorboxForm from '@/components/payment/donorbox/donorbox-nl';

interface EmbeddedDonorboxPaymentProps {
  paymentMethod?: PaymentMethod;
  country?: string;
}

export const EmbeddedDonorboxPayment = ({ paymentMethod }: EmbeddedDonorboxPaymentProps) => {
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
        size="2xl"
        scrollBehavior="inside"
        classNames={{
          base: 'border border-gray-100 bg-white shadow-lg mt-16 md:mt-32',
        }}
      >
        <ModalContent>
          <ModalHeader className="border-b border-gray-200 px-6 pt-6 text-2xl font-bold">Make a Donation</ModalHeader>
          <ModalBody className="px-6 py-6">
            <div className="flex justify-center">
              <NLDonorboxForm />
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};
