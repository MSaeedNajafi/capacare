/**
 * Donorbox is used on the legacy Wordpress site.
 * If Capacare wants to keep using Donorbox, we could use this component in a modal.
 */

'use client';

import { useEffect } from 'react';

const DonorboxForm = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://donorbox.org/widget.js';
    script.setAttribute('paypalExpress', 'false');
    document.getElementsByTagName('head')[0].appendChild(script);

    return () => {
      const scripts = document.getElementsByTagName('script');
      for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].src === 'https://donorbox.org/widget.js') {
          scripts[i].remove();
        }
      }
    };
  }, []);

  return (
    <iframe
      src="https://donorbox.org/embed/test_capacare?default_interval=o&show_content=true"
      name="donorbox"
      height="600px"
      width="500px"
      allow="payment"
      className="w-full max-w-[500px] overflow-hidden"
    />
  );
};

export default DonorboxForm;
