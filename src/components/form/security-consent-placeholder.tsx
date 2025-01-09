/**
 * ReCaptchaConsentPlaceholder Component - A security consent interface for reCAPTCHA integration
 * Features:
 * - Visual security indicator with shield icon
 * - Clear consent messaging
 * - Cookie settings configuration trigger
 * - Responsive design
 * - Accessible button interaction
 * - Custom event dispatch for cookie settings
 */

import { FaShieldHalved } from 'react-icons/fa6';

export const ReCaptchaConsentPlaceholder = () => {
  const handleOpenCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('openCookieSettings'));
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm">
      <div className="mb-4">
        <FaShieldHalved className="mx-auto h-12 w-12 text-gray-400" />
      </div>
      <h3 className="mb-2 text-lg font-medium text-gray-900">Security Verification Required</h3>
      <p className="mb-4 text-gray-600">
        To protect our contact form from spam and automated submissions, we need your consent to use security cookies (reCAPTCHA). These cookies help
        us ensure that messages are sent by real people and are only active during form submission.
      </p>
      <button onClick={handleOpenCookieSettings} className="rounded-md bg-primary-500 px-4 py-2 text-white transition-colors hover:bg-primary-600">
        Configure Cookie Settings
      </button>
    </div>
  );
};
