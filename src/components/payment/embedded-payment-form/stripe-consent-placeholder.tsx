/**
 * StripeConsentPlaceholder Component - A cookie consent interface for Stripe payment processing.
 * Features:
 * - Clear user communication about cookie requirements
 * - Interactive cookie settings configuration
 * - Accessible button interaction
 * - Responsive design with Tailwind CSS
 * - Custom event dispatch for cookie settings
 * - Semantic HTML structure
 *
 * This component serves as a placeholder when Stripe payment processing requires
 * cookie consent from the user. It provides a clear explanation of why cookies
 * are needed and offers direct access to cookie configuration settings.
 *
 * Implementation Details:
 * - Uses CustomEvent API for cookie settings communication
 * - Implements Tailwind CSS for styling
 * - Follows accessibility best practices
 * - Maintains clear visual hierarchy
 */

export const StripeConsentPlaceholder = () => {
  const handleOpenCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('openCookieSettings'));
  };

  return (
    <div className="rounded-lg bg-white p-6 text-center">
      <h3 className="mb-2 text-lg font-medium text-gray-900">Cookie Consent Required</h3>
      <p className="mb-4 text-gray-600">
        To process payments securely through Stripe, we need your consent to use essential payment cookies. These cookies are necessary for handling
        transactions safely and are only active during the payment process.
      </p>
      <button onClick={handleOpenCookieSettings} className="rounded-md bg-primary px-4 py-2 text-white transition-colors hover:bg-primary/90">
        Configure Cookie Settings
      </button>
    </div>
  );
};
