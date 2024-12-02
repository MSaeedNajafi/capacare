import { Card, CardBody } from '@nextui-org/react';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import type { PortableTextBlock } from '@portabletext/react';

interface InformationCardProps {
  // content: PortableTextBlock[];
  className?: string;
}

export const InformationCard = ({
  // content,
  className = '',
}: InformationCardProps) => (
  <Card className={`bg-white ${className}`} shadow="md">
    <CardBody className="p-4 sm:p-6">
      <h1>Hello world</h1>
      {/*<PortableTextRenderer value={content} />*/}
    </CardBody>
  </Card>
);
