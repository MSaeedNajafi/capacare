'use client';
import { ReactNode } from 'react';
import classNames from 'classnames';
import styles from './index.module.css';
import { Text } from '@/ui/components/elements/Text';

interface ButtonProps {
  type: 'primary' | 'secondary' | 'tertiary';
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

type ButtonType = {
  class: string;
};

const buttonTypes: Record<ButtonProps['type'], ButtonType> = {
  primary: {
    class: styles.primary,
  },
  secondary: {
    class: styles.secondary,
  },
  tertiary: {
    class: styles.tertiary,
  },
};

export const Button = ({ type = 'primary', children, onClick, className, disabled = false }: ButtonProps) => {
  const buttonType = buttonTypes[type];

  return (
    <button
      className={classNames(!className && styles.button, !className && buttonType.class, className, { [styles.disabled]: disabled })}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      <Text variant={'span'} additionalClasses="flex flex-row justify-center items-center gap-2">
        {children}
      </Text>
    </button>
  );
};
