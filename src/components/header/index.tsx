/**
 * Header Component - A responsive navigation header with mobile support
 * Features:
 * - Responsive design with mobile hamburger menu
 * - Automatic mobile menu state management
 * - Custom logo integration
 * - Dynamic navigation items
 * - Window resize handling
 * - CSS module styling support
 * - Mobile breakpoint detection
 *
 * @prop className - Optional CSS class for custom styling
 * @prop navItems - Array of navigation items defining the menu structure
 *   - label: Display text for the navigation item
 *   - href: Target URL for the navigation item
 *   - target: Optional link target attribute
 */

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
