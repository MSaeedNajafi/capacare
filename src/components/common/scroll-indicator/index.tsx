/**
 * ScrollIndicator Component
 *
 * A React component that displays a bouncing down arrow indicator when the page
 * is scrollable. The indicator automatically hides when the user approaches the
 * bottom of the page or when the page becomes non-scrollable.
 *
 * Features:
 * - Shows/hides based on page scrollability
 * - Smooth fade transitions
 * - Responsive (hidden on mobile)
 * - Automatically removes from DOM when hidden
 * - Handles window resize events
 */

'use client';

import { useEffect, useState } from 'react';
import { MdKeyboardArrowDown } from 'react-icons/md';

export const ScrollIndicator = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isRendered, setIsRendered] = useState(true);

  const checkScrollability = () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.scrollY;

    const isScrollable = documentHeight > windowHeight && scrollTop + windowHeight < documentHeight - 50;

    setIsVisible(isScrollable);
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener('scroll', checkScrollability);
    window.addEventListener('resize', checkScrollability);

    return () => {
      window.removeEventListener('scroll', checkScrollability);
      window.removeEventListener('resize', checkScrollability);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) {
      const timeout = setTimeout(() => {
        setIsRendered(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
    setIsRendered(true);
  }, [isVisible]);

  if (!isRendered) return null;

  return (
    <div
      className={`fixed bottom-8 left-8 z-50 hidden animate-bounce transition-opacity duration-1000 md:block
        ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden="true"
    >
      <MdKeyboardArrowDown className="h-8 w-8 rounded-full bg-white/50 p-1 text-primary shadow-lg" />
    </div>
  );
};
