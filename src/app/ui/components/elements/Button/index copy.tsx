'use client';
import React from 'react';
import { extendVariants, Button as NextUIButton, ButtonProps as NextUIButtonProps } from '@nextui-org/react';
import classNames from 'classnames';
import styles from './index.module.css';

// Extend the Button component from NextUI with custom variants using extendVariants
export const MyButton = extendVariants(NextUIButton, {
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
      xs: 'px-2 min-w-12 h-6 text-tiny gap-1', // Extra small size
      md: 'px-4 min-w-20 h-10 text-small gap-2', // Medium size
      xl: 'px-8 min-w-28 h-14 text-large gap-4', // Extra large size
    },
    radius: {
      sm: 'sm', // Small rounded corners
      md: 'md', // Medium rounded corners
      lg: 'lg', // Large rounded corners
      full: 'full', // Full rounded corners
      none: 'none',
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

// Define interface for custom button props by extending NextUI button props
interface CustomButtonProps extends Omit<NextUIButtonProps, 'variant' | 'size' | 'rounded'> {
  variant?: 'primary' | 'secondary' | 'tertiary'; // Custom variants for button styles
  size?: 'sm' | 'md' | 'lg'; // Restrict to sizes supported by the extended button
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full'; // Add type for rounded prop
  disabled?: boolean;
}

// Create a mapping for button types to apply custom classes
const buttonTypes: Record<NonNullable<CustomButtonProps['variant']>, string> = {
  primary: styles.primary, // Class name for primary variant
  secondary: styles.secondary, // Class name for secondary variant
  tertiary: styles.tertiary, // Class name for tertiary variant
};

// Combined Button component that wraps the extended MyButton with additional styles and props
const Button: React.FC<CustomButtonProps> = ({
  className = '',
  children,
  variant = 'primary', // Default variant is primary
  size = 'md', // Default size is medium
  radius = 'md', // Default rounded corners are medium
  disabled = false,
  ...restProps
}) => {
  // Map custom variants to NextUI variants
  const nextUIVariant = variant === 'primary' ? 'solid' : variant === 'secondary' ? 'bordered' : 'shadow';

  // Determine the appropriate class for the button based on its variant
  const variantClass = buttonTypes[variant];

  // Combine custom styles and conditional classes
  const combinedClassName = classNames(styles.button, variantClass, className, {
    [styles.disabled]: disabled,
  });

  // Render the extended button with custom and default props
  return (
    <MyButton
      className={combinedClassName} // Apply combined class names
      variant={nextUIVariant} // Use mapped NextUI variant
      size={size} // Apply size prop
      radius={radius} // Apply rounded prop
      disabled={disabled} // Apply disabled prop
      {...restProps} // Spread remaining props
    >
      {children}
    </MyButton>
  );
};

export default Button;

// import { ReactNode } from 'react';
// import { Button as NextUIButton, ButtonProps as NextUIButtonProps } from '@nextui-org/react';
// import classNames from 'classnames';
// import styles from './index.module.css';

// // primatry --> solid
// // secondary --> bordered
// // tertiary --> shadow

// interface ButtonType {
//   class: string;
// }

// interface CustomButtonProps extends Omit<NextUIButtonProps, 'variant' | 'rounded' | 'size'> {
//   className?: string; // Allow custom class names for styling
//   variant?: 'primary' | 'secondary' | 'tertiary'; // Custom variants for button styles
//   rounded?: 'none' | 'sm' | 'md' | 'lg' | 'full'; // Add type for rounded prop
//   size?: 'sm' | 'md' | 'lg'; // Add type for size prop
//   onClick?: () => void;
//   disabled?: boolean;
// }

// const buttonTypes: Record<NonNullable<CustomButtonProps['variant']>, ButtonType> = {
//   primary: {
//     class: styles.primary, // Custom styles for primary variant
//   },
//   secondary: {
//     class: styles.secondary, // Custom styles for secondary variant
//   },
//   tertiary: {
//     class: styles.tertiary, // Custom styles for tertiary variant
//   },
// };

// const Button: React.FC<CustomButtonProps> = ({
//   className,
//   children,
//   variant = 'primary', // Default variant is primary
//   size = 'md', // Default size is medium
//   rounded = 'none', // Default rounded corners are medium
//   onClick,
//   disabled = false,
//   ...restProps
// }) => {
//   // Map custom variants to NextUI variants
//   const mapVariantToNextUI = (variant: 'primary' | 'secondary' | 'tertiary'): 'solid' | 'bordered' | 'shadow' => {
//     switch (variant) {
//       case 'primary':
//         return 'solid'; // Primary -> Solid
//       case 'secondary':
//         return 'bordered'; // Secondary -> Bordered
//       case 'tertiary':
//         return 'shadow'; // Tertiary -> Shadow
//       default:
//         return 'solid'; // Default to solid
//     }
//   };

//   // Override hover styles to make the button darker on hover
//   const hoverStyles = {
//     '&:hover': {
//       backgroundColor: 'var(--nextui-colors-primary700)', // Adjust for a darker color on hover
//     },
//   };

//   // Convert custom variant to NextUI variant
//   const nextUIVariant = mapVariantToNextUI(variant);

//   // Determine the appropriate class for the button based on its variant
//   const variantClass = buttonTypes[variant].class;

//   // Render the NextUI button with custom and default props
//   return (
//     <NextUIButton
//       className={`${variantClass} ${className}`}
//       size={size} // Pass size prop
//       rounded={rounded} // Pass rounded prop
//       variant={nextUIVariant} // Pass mapped NextUI variant
//       css={hoverStyles} // Custom styles for hover effect
//       {...restProps}
//       onClick={disabled ? undefined : onClick}
//       disabled={disabled}
//     >
//       {children}
//     </NextUIButton>
//   );
// };

// export default Button;

// // interface ButtonProps {
// //   variant?: 'primary' | 'secondary' | 'tertiary';
// //   children: ReactNode;
// //   onClick?: () => void;
// //   className?: string;
// //   disabled?: boolean;
// // }

// // type ButtonType = {
// //   class: string;
// // };

// // const buttonTypes: Record<NonNullable<ButtonProps['variant']>, ButtonType> = {
// //   primary: {
// //     class: styles.primary,
// //   },
// //   secondary: {
// //     class: styles.secondary,
// //   },
// //   tertiary: {
// //     class: styles.tertiary,
// //   },
// // };

// // export const Button = ({ variant = 'primary', children, onClick, className, disabled = false }: ButtonProps) => {
// //   const buttonType = buttonTypes[variant];

// //   return (
// //     <button
// //       className={classNames(styles.button, !className && buttonType.class, className, { [styles.disabled]: disabled })}
// //       onClick={disabled ? undefined : onClick}
// //       disabled={disabled}
// //     >
// //       {children}
// //     </button>
// //   );
// // };
