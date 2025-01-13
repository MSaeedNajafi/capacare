/**
 * LoadingSpinner Component - A customizable loading indicator using CSS animations.
 * Features:
 * - Centered layout with flexbox
 * - Smooth spinning animation
 * - Configurable size and colors via Tailwind classes
 * - Transparent border top for visual effect
 * - Accessible loading state indicator
 */

export const LoadingSpinner = () => {
  return (
    <>
      <div className="flex h-48 items-center justify-center">
        <div role="status" aria-label="Loading" className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    </>
  );
};
