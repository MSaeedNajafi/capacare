import Link from 'next/link';
import styles from './index.module.css';
import { IconType } from 'react-icons';
import { Divider } from '@nextui-org/react';
import { Text } from '@/ui/components/elements/Text';

type IconLinkCardProps = {
  icon: IconType;
  title: string;
  text: string;
  redirectUrl: string;
};

const IconLinkCard = ({ icon: Icon, title, text, redirectUrl }: IconLinkCardProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.icon}>
          <Icon className={styles.icon} />
        </div>
        <Divider className={styles.separator} />

        <div className={styles.title}>
          <Text variant="h6" additionalClasses={styles.text}>
            {title}
          </Text>
        </div>
        <div className={styles.hoverContent}>
          <Link href={redirectUrl} className={styles.redirect}>
            <Text variant="body2" additionalClasses={styles.itemText}>
              {text}
            </Text>
            <Icon style={{ fontSize: 20 }} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IconLinkCard;
