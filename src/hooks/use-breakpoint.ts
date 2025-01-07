'use client';

import defaultTheme from 'tailwindcss/defaultTheme';
import { useEffect, useState } from 'react';
import { getBreakpoint } from '@/utils/get-break-point/get-break-point';

export const useBreakpoint = (breakpoint: keyof typeof defaultTheme.screens) => {
  const [isBelow, setIsBelow] = useState(false);

  useEffect(() => {
    const checkBreakpoint = () => {
      const breakpointValue = getBreakpoint(breakpoint);
      setIsBelow(window.innerWidth < breakpointValue);
    };

    // Check on mount
    checkBreakpoint();

    // Add resize listener
    window.addEventListener('resize', checkBreakpoint);

    // Cleanup
    return () => window.removeEventListener('resize', checkBreakpoint);
  }, [breakpoint]);

  return isBelow;
};
