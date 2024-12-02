import { Card, CardBody } from '@nextui-org/react';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import type { PortableTextBlock } from '@portabletext/react';
import { MdLocationOn } from 'react-icons/md';
import { Text } from '@/components/common/text';
import { DynamicIcon } from '@/components/common/dynamic-icon';

interface InformationCardProps {
  icon?: string;
  title?: string;
  content: PortableTextBlock[];
  className?: string;
}

export const InformationCard = ({ icon, title, content, className = '' }: InformationCardProps) => (
  <Card className={`bg-white ${className}`} shadow="md">
    <CardBody className="p-4 sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex-shrink-0 rounded-full bg-black/10 p-2">
          {/*<MdLocationOn className="h-5 w-5 text-primary-500" />*/}
          <DynamicIcon iconName={icon} className="h-5 w-5 text-primary-500" />
        </div>
        <Text variant="h4">{title}</Text>
      </div>

      <PortableTextRenderer value={content} />
    </CardBody>
  </Card>
);
