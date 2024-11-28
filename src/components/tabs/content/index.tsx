import { Card } from '@nextui-org/react';
import { Text } from '@/components/common/text';

interface IconItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title?: string;
  description?: string;
  small?: boolean;
}

export const IconItem = ({ icon: Icon, title, description, small = false }: IconItemProps) => (
  <div className="group flex items-center gap-4 transition-all duration-200">
    <div className="flex-shrink-0">
      <div
        className={`
        rounded-lg bg-primary-500/20
        transition-colors duration-300 
        ${small ? 'p-1.5' : 'p-3'}
      `}
      >
        <Icon className={`${small ? 'h-4 w-4' : 'h-6 w-6'} text-primary-500`} />
      </div>
    </div>
    <div className="flex-grow">
      <Text variant="span" className="font-semibold">
        {title}
      </Text>
      {description && <Text variant="p">{description}</Text>}
    </div>
  </div>
);

interface ContentCardProps {
  items?: readonly string[];
  customContent: React.ReactNode;
}

interface GradientWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const GradientWrapper = ({ children, className = '' }: GradientWrapperProps) => (
  <div className={`rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner ${className}`}>{children}</div>
);

export const ContentCard = ({ customContent }: ContentCardProps) => (
  <Card className="group bg-white p-1 shadow-md transition-all duration-300">
    <div className="space-y-8">{customContent}</div>
  </Card>
);
