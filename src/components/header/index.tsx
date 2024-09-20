'use client';
import { useState, useEffect } from 'react';
import classNames from 'classnames';
import styles from './header.module.scss';
import { Navigation } from '@/components/navigation';
import { HamburgerMenu } from '@/components/hamburger-menu';
import { Logo } from '@/components/common/logo';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';

export const navitems = [
  { label: 'Home', url: '/' },
  { label: 'About', url: '/about' },
  { label: 'News', url: '/news' },
  { label: 'Gallery', url: '/gallery' },
  { label: 'Join us', url: '/join-us' },
  { label: 'Contact', url: '/contact' },
];

const mobileSize = getBreakpoint('md');

export const Header = ({ ...restProps }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const { className } = restProps;

  useEffect(() => {
    const isClient = typeof window !== 'undefined';
    if (isClient) {
      const handleResize = () => {
        const isMobile = window.innerWidth <= mobileSize;
        setIsMobileView(isMobile);
        if (!isMobile) {
          setMobileMenuOpen(false);
        }
      };

      setIsMobileView(window.innerWidth <= mobileSize);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <header className={classNames(className, styles.header, styles.headerItems)}>
      <div className={styles.headerContainer}>
        <Logo src="/static/capacare_original-1.png" width={150} height={150} />

        {isMobileView && <HamburgerMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />}

        <Navigation navItems={navitems} isMobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>
    </header>
  );
};
