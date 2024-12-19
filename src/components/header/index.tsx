'use client';

import { useEffect, useState } from 'react';
import classNames from 'classnames';
import styles from './header.module.scss';
import { Navigation } from '@/components/navigation';
import { HamburgerMenu } from '@/components/hamburger-menu';
import { Logo } from '@/components/common/logo';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';
import { NavItem } from '@/lib/common-types/nav-item';

interface HeaderProps {
  className?: string;
  navItems: NavItem[];
}

export const Header = ({ className, navItems }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const mobileSize = getBreakpoint('md');
    const handleResize = () => {
      if (window.innerWidth >= mobileSize) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={classNames(className, styles.header)}>
      <div className={styles.headerContainer}>
        <Logo src="/static/capacare_original-1.png" width={100} />

        <HamburgerMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

        <Navigation navItems={navItems} isMobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>
    </header>
  );
};
