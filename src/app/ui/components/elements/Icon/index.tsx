import React from 'react';
import { IconType } from 'react-icons';
import Link from 'next/link';
import styles from './index.module.css';

type IconProps = {
  Icon: IconType;
  size: number;
  redirectUrl: string;
};

const SocialIcon: React.FC<IconProps> = ({ Icon, size, redirectUrl }) => {
  return (
    <Link className={styles.footerIcon} href={redirectUrl} passHref>
      <Icon size={size} className={styles.icon} />
    </Link>
  );
};

export default SocialIcon;
