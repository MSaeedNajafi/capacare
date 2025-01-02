import React from 'react';

export const StripeConsentPlaceholder = () => {
  const handleOpenCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('openCookieSettings'));
  };

  return (
    <div className="rounded-lg bg-white p-6 text-center">
      <div className="mb-4">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H8m4-6V4m0 0v2m0-2h2m-2 0H8" />
        </svg>
      </div>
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
