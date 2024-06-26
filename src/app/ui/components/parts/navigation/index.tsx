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
      className={`${isMobile ? 'absolute left-0 top-full w-1/2 bg-white' : 'lg:relative lg:flex lg:w-auto lg:bg-transparent lg:text-gray-900'}
        ${isMobile ? 'block' : 'hidden'}`}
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
