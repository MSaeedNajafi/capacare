import { Link } from '@nextui-org/react';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Text } from '@/components/common/text';
import { Button } from '../common/button';
import { FaHeart } from 'react-icons/fa6';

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
      <div className={classNames(styles.container, isMobileMenuOpen ? 'px-6' : '')}>
        <div className={styles.linkContainer}>
          {navItems.map((navItem, index) => {
            const isActive = pathname === navItem.url;
            const linkClassNames = classNames(classesNavLink, isActive ? activeItemClass : inactiveItemClass);
            return (
              <Link key={index} href={navItem.url} className={linkClassNames} onClick={handleNavClick} size="lg" color="primary">
                {navItem.label[0].toUpperCase() + navItem.label.slice(1)}
              </Link>
            );
          })}
        </div>
        <Button
          color="primary"
          size="md"
          isDonateButton
          endContentIcon={<FaHeart />}
          onClick={() => {
            console.log('redirect to donate button.');
          }}
          className={classNames(isMobileMenuOpen ? 'w-full' : '')}
        >
          Donate
        </Button>
        <Link href="#" size="sm">
          Test
        </Link>
        <Link href="#" size="md">
          Test
        </Link>
        <Link href="#" size="lg">
          Test
        </Link>
      </div>
    </nav>
  );
};
