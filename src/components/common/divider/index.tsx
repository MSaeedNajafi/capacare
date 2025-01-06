/**
 * A horizontal divider component that renders a line separator.
 * Takes optional className prop to extend default styling.
 * Default styling includes a light gray border and vertical margin.
 */

interface DividerProps {
  className?: string;
}

export const Divider = ({ className = '' }: DividerProps) => {
  const defaultClasses = 'border-t border-gray-300 my-4';

  return <div className={`${defaultClasses} ${className}`} />;
};
