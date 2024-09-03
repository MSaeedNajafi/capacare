'use client';
import React from 'react';
import { ButtonProps as NextUIButtonProps } from '@nextui-org/react';
import { tv } from 'tailwind-variants';
import classNames from 'classnames';

export const CustomBtn = tv({
  // these are the options you have for the button and base on this you wil get different buttons.
  base: 'font-medium flex flex-row items-center justify-center',
  variants: {
    color: {
      primary: 'bg-primary-500 text-white hover:bg-primary-600 hover:bg-primary-700',
      secondary: 'bg-transparent border border-secondary text-secondary hover:bg-secondary-700',
      success: 'bg-success-500 text-white hover:bg-success-600',
    },
    disabled: {
      true: 'pointer-events-auto cursor-not-allowed bg-disabledButtonBg border-disabledButtonBorder text-customTextColor opacity-50 hover:bg-disabledButtonBg hover:border-disabledButtonBorder hover:text-customTextColor',
      false: 'cursor-pointer',
    },
    isDonateButton: {
      true: 'btn-donate',
    },
    isIconOnly: {
      true: 'items-center justify-center',
    },
    iconSize: {
      sm: 'px-2 min-w-10 h-10',
      md: 'px-4 min-w-12 h-12',
      lg: 'px-4 min-w-14 h-14',
    },
    size: {
      sm: 'px-2 min-w-10 h-8  gap-1',
      md: 'px-4 min-w-12 h-10  gap-2',
      lg: 'px-4 min-w-14 h-12  gap-4',
    },
    radius: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
  },
});

interface CustomButtonProps extends Omit<NextUIButtonProps, 'size' | 'rounded' | 'color'> {
  color?: 'primary' | 'secondary' | 'success';
  size?: 'sm' | 'md' | 'lg';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  disabled?: boolean;
  onClick?: () => void;
  isIconOnly?: boolean;
  startContentIcon?: React.ReactNode;
  endContentIcon?: React.ReactNode;
  isDonateButton?: boolean;
  children: React.ReactNode;
  iconSize?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<CustomButtonProps> = ({
  className = '',
  children,
  size = 'md',
  radius = 'md',
  disabled = false,
  onClick,
  isIconOnly = false,
  color = 'primary',
  startContentIcon,
  endContentIcon,
  iconSize = 'md',
  isDonateButton = false,
}) => {
  return (
    <button
      className={classNames(
        className,
        CustomBtn({
          color,
          size: !isIconOnly ? size : undefined,
          radius,
          disabled,
          isIconOnly,
          iconSize: isIconOnly ? iconSize : undefined,
          isDonateButton,
        }),
      )}
      onClick={onClick}
    >
      {isIconOnly ? (
        children
      ) : (
        <>
          {startContentIcon && <span>{startContentIcon}</span>}
          {children}
          {endContentIcon && <span>{endContentIcon}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
