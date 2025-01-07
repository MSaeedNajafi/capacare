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
