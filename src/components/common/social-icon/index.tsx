/**
 * SocialIcon Component
 *
 * Renders a social media icon that can optionally function as a link.
 * Applies different hover styles based on whether it's a link or static icon.
 */

import { IconType } from 'react-icons';
import Link from 'next/link';
import styles from './social-icon.module.scss';

type SocialIconProps = {
  Icon: IconType;
  size: number;
  redirectUrl?: string;
};

export const SocialIcon = ({ Icon, size, redirectUrl }: SocialIconProps) => {
  if (redirectUrl) {
    return (
      <Link href={redirectUrl} className={styles.footerIcon} passHref data-testid="social-icon-wrapper">
        <Icon size={size} className={styles.icon} data-testid="social-icon" />
      </Link>
    );
  }
  return (
    <div className={styles.footerIconNoHover} data-testid="social-icon-wrapper">
      <Icon size={size} className={styles.iconNoHover} data-testid="social-icon" />
    </div>
  );
};
