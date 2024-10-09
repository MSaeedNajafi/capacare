import { Link } from '@nextui-org/react';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Button } from '../common/button';
import { FaHeart } from 'react-icons/fa6';
import { CustomButtonColor } from '@/components/common/button/enums';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const Navigation = ({ navItems, isMobileMenuOpen, setMobileMenuOpen, size = 'md' }: NavProp) => {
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
              <Link key={index} href={navItem.url} className={linkClassNames} onClick={handleNavClick} size={size}>
                <span className={styles.linkText}>{navItem.label[0].toUpperCase() + navItem.label.slice(1)}</span>
              </Link>
            );
          })}
        </div>
        <Button
          color={CustomButtonColor.Primary}
          size="md"
          isDonateButton
          endContentIcon={<FaHeart />}
          onClick={() => {
            console.log('redirect to donate button.');
          }}
          className={classNames(isMobileMenuOpen ? 'w-full' : '', 'shadow-lg')}
        >
          Donate
        </Button>
      </div>
    </nav>
  );
};
