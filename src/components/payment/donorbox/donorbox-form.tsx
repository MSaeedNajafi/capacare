/**
 * DonorboxForm Component - A dynamic donation form integration using Donorbox's widget.
 * Features:
 * - Responsive design with mobile optimization
 * - Dynamic script loading and cleanup
 * - Configurable donation form URL
 * - Automatic mobile/desktop layout switching
 * - PayPal Express integration support (currently disabled)
 * - Iframe security configuration for payments
 * - Memory leak prevention with proper cleanup
 *
 * @component
 * @prop {string} formUrl - The complete Donorbox form URL to be embedded
 *
 * Implementation Details:
 * - Dynamically injects Donorbox widget script
 * - Handles responsive layout changes
 * - Manages script cleanup on unmount
 * - Uses iframe with specific security attributes
 * - Implements mobile-first responsive design
 *
 * Usage Examples:
 * - NLDonorboxForm: Pre-configured form for Netherlands donations
 * - InternationalDonorboxForm: Pre-configured form for international donations
 */

'use client';

import { useEffect, useState } from 'react';

const DONORBOX_SCRIPT_URL = 'https://donorbox.org/widget.js';

interface DonorboxFormProps {
  formUrl: string;
}

export const DonorboxForm = ({ formUrl }: DonorboxFormProps) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = DONORBOX_SCRIPT_URL;
    script.setAttribute('paypalExpress', 'false');
    document.getElementsByTagName('head')[0].appendChild(script);

    // Set up responsive behavior
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();

    // Add resize listener
    window.addEventListener('resize', handleResize);

    return () => {
      // Clean up script
      const scripts = document.getElementsByTagName('script');
      for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].src === DONORBOX_SCRIPT_URL) {
          scripts[i].remove();
        }
      }
      // Remove resize listener
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="flex w-full justify-center">
      <iframe
        src={`${formUrl}?default_interval=o&show_content=true`}
        name="donorbox"
        height={isMobile ? '800px' : '600px'}
        style={{
          maxWidth: '100%',
          minWidth: isMobile ? '100%' : '500px',
          width: isMobile ? '100%' : '500px',
        }}
        allow="payment"
        className="bg-transparent"
      />
    </div>
  );
};

export const NLDonorboxForm = () => <DonorboxForm formUrl="https://donorbox.org/embed/test_capacare" />;

export const InternationalDonorboxForm = () => <DonorboxForm formUrl="https://donorbox.org/embed/test_capacare_international" />;
