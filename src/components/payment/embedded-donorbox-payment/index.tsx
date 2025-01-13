/**
 * EmbeddedDonorboxPayment Component - A modal-based donation interface using Donorbox.
 * Features:
 * - Country-specific donation form routing
 * - Responsive modal design with mobile optimization
 * - Initial card display with donation CTA
 * - Full-screen modal with embedded Donorbox form
 * - Graceful fallback to international form
 *
 * @component
 * @param {Object} props
 * @param {string} props.defaultInternationalDonorboxForm - Default Donorbox form URL for international donors
 * @param {CountryDonorboxForm[]} props.countryDonorboxForms - Array of country-specific Donorbox form configurations
 * @param {string} [props.country] - Optional two-letter country code (e.g., 'US', 'NO') for form selection
 *
 * Modal Breakpoints:
 * - Mobile (< md): 95vw width, top margin 8
 * - Tablet (md): 85vw width, top margin 32
 * - Desktop (lg+): 75vw width, top margin 32
 *
 * Key Behaviors:
 * - Determines appropriate form URL based on user's country
 * - Case-insensitive country code matching
 * - Falls back to default international form when:
 *   - No country is provided
 *   - Country doesn't match any configured forms
 * - Manages modal state and transitions
 * - Preserves scroll position of parent page
 */

'use client';

import { useState } from 'react';
import { Card, CardBody, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { Button } from '@/components/common/button';
import { DonorboxForm } from '@/components/payment/donorbox/donorbox-form';
import { CountryDonorboxForm } from '@/lib/common-types/page-builder/sections/Donation';

interface EmbeddedDonorboxPaymentProps {
  defaultInternationalDonorboxForm: string;
  countryDonorboxForms: CountryDonorboxForm[];
  country?: string;
}

export const EmbeddedDonorboxPayment = ({ defaultInternationalDonorboxForm, countryDonorboxForms, country }: EmbeddedDonorboxPaymentProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const getFormUrl = () => {
    if (!country) return defaultInternationalDonorboxForm;

    const countryForm = countryDonorboxForms.find((form) => form.country.code.toUpperCase() === country.toUpperCase());

    return countryForm ? countryForm.donorboxUrl : defaultInternationalDonorboxForm;
  };

  const formUrl = getFormUrl();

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
              <DonorboxForm formUrl={formUrl} />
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
