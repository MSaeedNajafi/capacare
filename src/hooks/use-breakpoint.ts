/**
 * useBreakpoint Hook - A responsive breakpoint detection hook for React applications
 * Features:
 * - Real-time window size monitoring
 * - Tailwind breakpoint integration
 * - Memory leak prevention with cleanup
 * - TypeScript support with strict typing
 * - Efficient state updates
 * - Server-side rendering compatibility
 *
 * @param breakpoint - Tailwind breakpoint key to check against (e.g., 'sm', 'md', 'lg')
 * @returns boolean - True if current window width is below specified breakpoint
 */

'use client';

import defaultTheme from 'tailwindcss/defaultTheme';
import { useEffect, useState } from 'react';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';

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
