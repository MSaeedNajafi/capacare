import React, { ReactNode } from 'react';
import classNames from 'classnames';
import { Button } from '@nextui-org/react';
import { FaHeart, FaChevronRight } from 'react-icons/fa';
import styles from './index.module.css';
import { Text } from '@/ui/components/elements/Text';

interface CustomButtomProps {
  type: 'donation' | 'primary' | 'secondary' | 'default';
  children: ReactNode;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  radius?: 'full' | 'lg' | 'md' | 'sm' | 'none';
}

export const CustomButtom: React.FC<CustomButtomProps> = ({ type, children, onClick, size = 'lg', radius = 'md' }) => {
  let buttonBGColor: CustomButtomProps['type'] = 'primary';
  let buttonVariant: 'solid' | 'bordered';
  let buttonClass: string = 'solid';
  switch (type) {
    case 'primary':
      buttonBGColor = 'primary';
      buttonVariant = 'solid';
      buttonClass = styles.primary;
      break;
    case 'secondary':
      buttonBGColor = 'primary';
      buttonVariant = 'bordered';
      buttonClass = styles.secondary;
      break;
    case 'donation':
      buttonBGColor = 'primary';
      buttonVariant = 'solid';
      buttonClass = styles.donation;
      break;
    case 'donation':
      buttonBGColor = 'default';
      buttonVariant = 'solid';
      buttonClass = styles.default;
      break;
    default:
      buttonBGColor = 'primary';
      buttonVariant = 'solid';
  }
  return (
    <Button
      className={classNames(styles.customButton, buttonClass)}
      color={buttonBGColor}
      onClick={onClick}
      size={size}
      variant={buttonVariant}
      radius={radius}
    >
      <Text variant={'button'}>{children}</Text>
      {type === 'donation' && <FaHeart />}
      {type === 'default' && <FaChevronRight />}
    </Button>
  );
};
