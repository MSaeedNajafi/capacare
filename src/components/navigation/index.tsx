import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Text } from '@/components/common/text';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}

export const Navigation = ({ navItems, isMobileMenuOpen, setMobileMenuOpen }: NavProp) => {
  const pathname = usePathname();
  const activeItemClass = isMobileMenuOpen ? styles.activeItemMobile : styles.activeItem;
  const inactiveItemClass = isMobileMenuOpen ? styles.inactiveItemMobile : styles.inactiveItem;
  const classesNavLink = classNames({
    [styles.navLinkMobile]: isMobileMenuOpen,
    [styles.navLink]: !isMobileMenuOpen,
  });
  const classMobileOrDesktop = classNames({
    [styles.mobileView]: isMobileMenuOpen,
    [styles.desktopView]: !isMobileMenuOpen,
  });

  const handleNavClick = () => {
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={classMobileOrDesktop}>
      <div className={styles.container}>
        {navItems.map((navItem, index) => {
          const isActive = pathname === navItem.url;
          const linkClassNames = classNames(classesNavLink, isActive ? activeItemClass : inactiveItemClass);
          return (
            <Link key={index} href={navItem.url} className={linkClassNames} onClick={handleNavClick}>
              <Text variant="btnText">{navItem.label.toUpperCase()}</Text>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
