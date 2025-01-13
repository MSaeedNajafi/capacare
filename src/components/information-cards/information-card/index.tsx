/**
 * InformationCard Component - A versatile card component for displaying information with icons and content.
 * Features:
 * - Configurable icon display with dynamic icon loading
 * - Title and content sections
 * - Portable text content rendering
 * - Responsive padding
 * - Custom styling support via className
 * - Shadow and background styling
 * - Flexible layout with icon and title grouping
 *
 * @prop icon - Optional string identifier for the dynamic icon to display
 * @prop title - Optional title text to display in the card header
 * @prop content - Array of PortableTextBlock objects to render as card content
 * @prop className - Optional CSS class string for custom styling
 */

import { Card, CardBody } from '@nextui-org/react';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import type { PortableTextBlock } from '@portabletext/react';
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
      {(icon || title) && (
        <div className="mb-6 flex items-center gap-3">
          {icon && (
            <div className="flex-shrink-0 rounded-full bg-black/10 p-2">
              <DynamicIcon iconName={icon} className="h-5 w-5 text-primary-500" />
            </div>
          )}
          {title && <Text variant="h5">{title}</Text>}
        </div>
      )}

      <PortableTextRenderer value={content} />
    </CardBody>
  </Card>
);
