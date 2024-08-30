'use client';
import React from 'react';
import { extendVariants, Button as NextUIButton, ButtonProps as NextUIButtonProps } from '@nextui-org/react';

export const MyButton = extendVariants(NextUIButton, {
  variants: {
    color: {
      primary: 'bg-primary-500 text-white',
      secondary: 'bg-transparent border border-white text-white',
      tertiary: 'bg-success-500 text-white shadow-lg',
    },
    isDisabled: {
      true: 'pointer-events-auto cursor-not-allowed bg-[#eaeaea] border-[#eaeaea] text-[#000] opacity-50', // Disabled state
      false: 'cursor-pointer',
    },
    size: {
      sm: 'px-2 min-w-10 h-8 text-tiny gap-1', // Extra small size
      md: 'px-4 min-w-12 h-10 text-small gap-2', // Medium size
      lg: 'px-4 min-w-14 h-12 text-medium gap-4', // Extra large size
    },
  },
});

interface CustomButtonProps extends Omit<NextUIButtonProps, 'size' | 'rounded' | 'color'> {
  color?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  disabled?: boolean;
  onClick?: () => void;
  isIconOnly?: boolean;
  startContent?: boolean;
  endContent?: boolean;
  startContentIcon?: React.ReactNode;
  endContentIcon?: React.ReactNode;
  isLoading?: boolean;
}

const Button: React.FC<CustomButtonProps> = ({
  className = '',
  children,
  size = 'md',
  radius = 'md',
  disabled = false,
  onClick,
  isIconOnly = false,
  startContent = false,
  endContent = false,
  color = 'primary',
  startContentIcon,
  endContentIcon,
  isLoading = false,
  ...restProps
}) => {
  const spinner = <span>{children}</span>; // Replace with your spinner component

  const getIconOnlyStyles = (size: string) => {
    switch (size) {
      case 'sm':
        return { width: '2.5rem', height: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' };
      case 'md':
        return { width: '3rem', height: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'center' };
      case 'lg':
        return {
          width: '3.5rem',
          height: '3.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        };
      default:
        return {};
    }
  };

  const iconOnlyStyles = isIconOnly ? getIconOnlyStyles(size) : {};

  return (
    <MyButton
      className={className}
      color={color}
      size={size}
      radius={radius}
      isDisabled={disabled}
      onClick={onClick}
      style={iconOnlyStyles}
      {...restProps}
      isLoading={isLoading}
    >
      {isLoading ? (
        spinner
      ) : isIconOnly ? (
        children
      ) : (
        <>
          {startContent && startContentIcon && <span className="start-icon">{startContentIcon}</span>}
          {children}
          {endContent && endContentIcon && <span className="end-icon">{endContentIcon}</span>}
        </>
      )}
    </MyButton>
  );
};

export default Button;
