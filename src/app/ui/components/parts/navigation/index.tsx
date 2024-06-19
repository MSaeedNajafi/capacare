import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './nav.module.css';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
  isMobile: boolean;
}

export default function Nav({ navItems, isMobile }: NavProp) {
  const pathname = usePathname();

  return (
    <div className={` ${styles.container}`}>
      {navItems.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.url}
          className={`${isMobile ? styles.navLinkMobile : styles.navLink} ${pathname === navItem.url ? (isMobile ? styles.activeItemMobile : styles.activeItem) : isMobile ? styles.inactiveItemMovile : styles.inactiveItem}`}
        >
          {navItem.label.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
