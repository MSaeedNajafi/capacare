/**
 * IconItem Component - A flexible component that displays an icon with optional title and description.
 * Features:
 * - Customizable icon from any React component
 * - Optional title and description text
 * - Responsive sizing with small variant
 * - Consistent styling with primary color theme
 * - Smooth hover transitions
 * - Accessible text rendering using Text component
 * - Group hover effects
 *
 * @component
 * @prop {React.ComponentType<{ className?: string }>} icon - React component to be used as the icon
 * @prop {string} [title] - Optional title text displayed next to the icon
 * @prop {string} [description] - Optional description text displayed below the title
 * @prop {boolean} [small=false] - Toggle for smaller icon and padding size
 */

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
