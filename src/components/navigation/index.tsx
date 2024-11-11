import { Link } from '@nextui-org/react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Button } from '../common/button';
import { FaChevronDown, FaHeart } from 'react-icons/fa6';
import { CustomButtonColor } from '@/components/common/button/enums';
import { useState } from 'react';
import { navItems } from '@/lib/common-types/navItems';
import { NavLinkItem } from './NavLinkItem';

interface NavProp {
  navItems: navItems;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const Navigation = ({ navItems, isMobileMenuOpen, setMobileMenuOpen, size = 'md' }: NavProp) => {
  const router = useRouter();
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
          {navItems.map((navItem, index) => (
            <NavLinkItem
              key={index}
              label={navItem.label}
              url={navItem.url}
              chilMenu={navItem.children}
              isMobileMenuOpen={isMobileMenuOpen}
              size={size}
              onCloseMenu={handleNavClick}
              index={index}
            />
          ))}
        </div>
        <Button
          color={CustomButtonColor.Primary}
          size="md"
          isDonateButton
          endContentIcon={<FaHeart />}
          onClick={() => router.push('/donate')}
          className={classNames(isMobileMenuOpen ? 'w-full' : '', 'shadow-lg')}
        >
          Donate
        </Button>
      </div>
    </nav>
  );
};
