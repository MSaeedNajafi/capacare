/**
 * A wrapper component that applies a subtle gradient background with rounded corners and inner shadow.
 * Takes optional className to extend default styles.
 */

interface GradientWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const GradientWrapper = ({ children, className = '' }: GradientWrapperProps) => (
  <div className={`rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner ${className}`}>{children}</div>
);
