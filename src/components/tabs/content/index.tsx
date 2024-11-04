import { Card } from '@nextui-org/react';
import { IconType } from 'react-icons';
import { Text } from '@/components/common/text';

interface ListItemProps {
  children: React.ReactNode;
  small?: boolean;
}

export const ListItem = ({ children, small = false }: ListItemProps) => (
  <li className="group flex items-start gap-4 transition-all duration-200" role="listitem">
    <span
      className={`mt-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-red-500 to-red-600 
      ${small ? 'h-2 w-2' : 'h-3 w-3'} 
      shadow-sm transition-all duration-200`}
      aria-hidden="true"
    />
    <Text variant="span">{children}</Text>
  </li>
);

interface DefaultListProps {
  items: readonly string[];
  small?: boolean;
}

export const DefaultList = ({ items, small = false }: DefaultListProps) => (
  <ul className="space-y-5" role="list">
    {items.map((item) => (
      <ListItem key={item} small={small}>
        {item}
      </ListItem>
    ))}
  </ul>
);

interface IconItemProps {
  icon: IconType;
  content: string;
  small?: boolean;
}

interface UnifiedIconItemProps {
  icon: React.ComponentType<{ className?: string }>;
  title?: string;
  description?: string;
  small?: boolean;
}

export const IconItem = ({ icon: Icon, title, description, small = false }: UnifiedIconItemProps) => (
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
