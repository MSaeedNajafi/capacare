import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './nav.module.css';
import classNames from 'classnames';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
  isMobile?: boolean;
}

export default function Nav({ navItems, isMobile }: NavProp) {
  const pathname = usePathname();
  const activeItemClass = isMobile ? styles.activeItemMobile : styles.activeItem;
  const inactiveItemClass = isMobile ? styles.inactiveItemMobile : styles.inactiveItem;

  return (
    <nav
      className={`${isMobile ? styles.mobileView : styles.desktopView}
        `}
    >
      <div className={styles.container}>
        {navItems.map((navItem, index) => {
          const isActive = pathname === navItem.url;
          const linkClassNames = classNames(isMobile ? styles.navLinkMobile : styles.navLink, isActive ? activeItemClass : inactiveItemClass);
          return (
            <Link key={index} href={navItem.url} className={linkClassNames}>
              {navItem.label.toUpperCase()}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
