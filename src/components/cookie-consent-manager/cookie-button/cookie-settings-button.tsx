/**
 * CookieSettingsButton is a customizable button component for managing cookie preferences.
 * It provides two layout variants (fixed or inline positioning) and supports custom styling.
 *
 * Features:
 * - Fixed positioning option for persistent visibility (hidden on mobile)
 * - Inline variant for custom placement
 * - Hover animations and transition effects
 * - Accessible with aria-label
 * - Custom class support for styling flexibility
 *
 * @param onOpenSettings - Callback function triggered when button is clicked
 * @param className - Optional custom CSS classes
 * @param variant - Layout variant: 'fixed' (default) or 'inline'
 */

import React from 'react';
import { MdSettings } from 'react-icons/md';
import classNames from 'classnames';

interface CookieSettingsButtonProps {
  onOpenSettings: () => void;
  className?: string;
  variant?: 'fixed' | 'inline';
}

export const CookieSettingsButton = ({ onOpenSettings, className, variant = 'fixed' }: CookieSettingsButtonProps) => {
  const baseClasses =
    'flex items-center justify-center rounded-md border border-danger-600 bg-danger-500 p-3 text-secondary-500 shadow-lg transition-all duration-200 hover:bg-danger-600 hover:scale-110';
  const fixedClasses = 'fixed bottom-4 right-4 z-50 hidden md:block';

  return (
    <button
      onClick={onOpenSettings}
      className={classNames(baseClasses, variant === 'fixed' ? fixedClasses : '', className)}
      aria-label="Cookie Settings"
    >
      <MdSettings size={24} />
    </button>
  );
};
