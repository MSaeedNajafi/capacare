import React from 'react';
import { IconType } from 'react-icons';
import Link from 'next/link';
import styles from './index.module.css';

type IconTypes = {
  Icon: IconType;
  size: number;
  redirectUrl: string;
};

export const Icon = ({ Icon, size, redirectUrl }: IconTypes) => {
  return (
    <Link href={redirectUrl} className={styles.footerIcon}>
      <Icon size={size} className={styles.icon} />
    </Link>
  );
};
