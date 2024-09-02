'use client';
import React from 'react';
import { FaHeart } from 'react-icons/fa6';
import Button from '../../elements/Button';
import styles from './index.module.css';

interface DonateButtonProps {
  onClick?: () => void;
  isLoading?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  text?: string;
}

// Create DonateButton component
const DonateButton: React.FC<DonateButtonProps> = ({
  text = 'Donate Now',
  onClick,
  isLoading = false,
  className = '',
  size = 'md',
  radius = 'md',
}) => {
  return (
    <Button
      className={`relative ${className} ${styles.donateButton}`}
      color="primary"
      size={size}
      radius={radius}
      onClick={onClick}
      endContentIcon={<FaHeart className={styles.donateIcon} />}
      isLoading={isLoading}
      endContent={true}
    >
      {text}
    </Button>
  );
};

export default DonateButton;
