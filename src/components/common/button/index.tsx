/**
 * @fileoverview Button Component
 *
 * The Button component is a versatile UI element that can render as either a button or link.
 * It supports multiple variants including:
 * - Different sizes (xs, sm, md, lg)
 * - Color schemes (primary, secondary, success)
 * - Icon placement (start/end)
 * - Loading states with spinner
 * - Disabled states
 * - Border radius variations
 * - Link functionality with Next.js integration
 *
 */

'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { Fragment } from 'react';
import { tv } from 'tailwind-variants';
import { ButtonProps } from './types';
import { CustomButtonColor } from '@/components/common/button/enums';

const ButtonVariants = tv({
  // These are the options you have for the button and basef on this you will get different buttons.
  base: 'font-medium flex flex-row items-center justify-center cursor-pointer',
  variants: {
    color: {
      primary: 'bg-primary-500 text-white hover:bg-primary-600 transition-all',
      secondary: 'bg-transparent border border-secondary text-secondary hover:bg-secondary-600 transition-all',
      success: 'bg-success-500 text-white hover:bg-success-600 transition-all',
    },
    disabled: {
      true: 'pointer-events-none cursor-not-allowed bg-danger-50 border-danger-50 text-default-700 opacity-50',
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
      xs: 'px-1 min-w-6 h-6 gap-1',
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

export const Button = ({
  children,
  href,
  startContentIcon,
  endContentIcon,
  className,
  onClick,
  target = '_self',
  size = 'md',
  radius = 'md',
  color = CustomButtonColor.Primary,
  iconSize = 'md',
  disabled = false,
  isIconOnly = false,
  isDonateButton = false,
  isLoading = false,
  isLinkButton = false,
}: ButtonProps) => {
  const buttonClasses = ButtonVariants({
    color,
    size: !isIconOnly ? size : undefined,
    radius,
    disabled,
    isIconOnly,
    iconSize: isIconOnly ? iconSize : undefined,
    isDonateButton,
  });

  const classes = classNames(buttonClasses, className);

  const commonMarkup = (
    <Fragment>
      {isLoading ? (
        // Spinner and Loading Text when isLoading is true
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
          Loading...
        </div>
      ) : isIconOnly ? (
        children
      ) : (
        <Fragment>
          {startContentIcon && <span>{startContentIcon}</span>}
          {children}
          {endContentIcon && <span>{endContentIcon}</span>}
        </Fragment>
      )}
    </Fragment>
  );

  const buttonMarkup = (
    <button className={classes} onClick={onClick} disabled={disabled || isLoading} aria-busy={isLoading} aria-disabled={disabled || isLoading}>
      {commonMarkup}
    </button>
  );

  const linkMarkup = href && (
    <Link className={classes} href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined} role="button">
      {commonMarkup}
    </Link>
  );

  return isLinkButton ? linkMarkup : buttonMarkup;
};
