interface GradientWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export const GradientWrapper = ({ children, className = '' }: GradientWrapperProps) => (
  <div className={`rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner ${className}`}>{children}</div>
);
