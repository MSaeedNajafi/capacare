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
