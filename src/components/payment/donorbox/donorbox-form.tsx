/**
 * DonorboxForm Component - A responsive iframe-based donation form integration.
 * Features:
 * - Automatically injects and manages Donorbox widget script
 * - Responsive design with mobile/desktop layouts
 * - PayPal Express integration support
 * - Secure payment handling
 * - Client-side only functionality
 *
 * @component
 * @param {Object} props
 * @param {string} props.formUrl - The Donorbox form URL to embed (e.g. https://donorbox.org/embed/campaign_name)
 *
 * Key Behaviors:
 * - Injects Donorbox widget script on mount
 * - Removes script on unmount to prevent conflicts
 * - Handles window resize events for responsive layout
 * - Uses different dimensions for mobile vs desktop views
 * - Supports secure payment processing
 *
 * Responsive Breakpoints:
 * - Mobile: < 768px (full width, taller form)
 * - Desktop: ≥ 768px (fixed width, shorter form)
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

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      const scripts = document.getElementsByTagName('script');
      for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].src === DONORBOX_SCRIPT_URL) {
          scripts[i].remove();
        }
      }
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
