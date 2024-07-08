import { IconType } from 'react-icons';
import Link from 'next/link';
import styles from './index.module.css';

type SocialIconProps = {
  Icon: IconType;
  size: number;
  redirectUrl?: string;
};

export const SocialIcon: React.FC<SocialIconProps> = ({ Icon, size, redirectUrl }) => {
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
