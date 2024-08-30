// MyButton.tsx

import { extendVariants, Button } from '@nextui-org/react';

// Extend the Button component from NextUI with custom variants
export const MyButton = extendVariants(Button, {
  variants: {
    // Custom color variants
    color: {
      olive: 'text-[#000] bg-[#84cc16]', // Olive color variant
      orange: 'bg-[#ff8c00] text-[#fff]', // Orange color variant
      violet: 'bg-[#8b5cf6] text-[#fff]', // Violet color variant
    },
    // Custom isDisabled variant
    isDisabled: {
      true: 'bg-[#eaeaea] text-[#000] opacity-50 cursor-not-allowed', // Disabled styling
    },
    // Custom size variants
    size: {
      xs: 'px-2 min-w-12 h-6 text-tiny gap-1 rounded-small', // Extra small size
      md: 'px-4 min-w-20 h-10 text-small gap-2 rounded-small', // Medium size
      xl: 'px-8 min-w-28 h-14 text-large gap-4 rounded-medium', // Extra large size
    },
  },
  // Define default variants
  defaultVariants: {
    color: 'olive', // Default color is olive
    size: 'xl', // Default size is extra large
  },
  // Compound variants for combining multiple variant conditions
  compoundVariants: [
    {
      isDisabled: true, // When button is disabled
      color: 'olive', // And color is olive
      class: 'bg-[#84cc16]/80 opacity-100', // Apply specific styles
    },
  ],
});
