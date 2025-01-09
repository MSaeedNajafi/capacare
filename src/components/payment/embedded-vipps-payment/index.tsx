/**
 * EmbeddedVippsPayment Component - A specialized payment component for Vipps integration
 * Features:
 * - Clean, card-based layout using NextUI components
 * - Customizable payment messaging
 * - Localization support through props
 * - Responsive design with consistent padding
 * - Accessible text styling with semantic headings
 * - Shadow elevation for visual hierarchy
 *
 * This component serves as a payment option display for the Vipps payment system,
 * commonly used in Nordic countries. It provides a user-friendly interface to
 * present Vipps as a payment method with customizable messaging.
 *
 * @prop paymentMethod - Configuration object for Vipps payment settings
 *   - vipps_title: Custom title for the Vipps payment section
 *   - vipps_message: Custom message describing the Vipps payment option
 * @prop country - Country code for potential future localization support
 */

import { Card, CardBody } from '@nextui-org/react';
import { Text } from '@/components/common/text';
import { PaymentMethod } from '@/lib/common-types/page-builder/sections/Donation';

interface EmbeddedVippsPaymentProps {
  paymentMethod?: PaymentMethod;
  country?: string;
}

export const EmbeddedVippsPayment = ({ paymentMethod }: EmbeddedVippsPaymentProps) => {
  return (
    <Card className="bg-white" shadow="md">
      <CardBody className="p-6">
        <Text variant="h4" className="mb-6">
          {paymentMethod?.vipps_title || 'Donate with Vipps'}
        </Text>
        <Text className="text-gray-600">{paymentMethod?.vipps_message || 'Contact us if you would like to donate with Vipps'}</Text>
      </CardBody>
    </Card>
  );
};
