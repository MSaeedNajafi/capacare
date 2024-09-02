'use client';
import { useState, useEffect } from 'react';
import classNames from 'classnames';
import styles from './index.module.scss';
import { Nav } from '@/ui/components/parts/navigation';
import { HamburgerMenu } from '@/ui/components/parts/hamburgerMenu';
import { Logo } from '@/ui/components/elements/Logo';

export const navitems = [
  { label: 'Home', url: '/' },
  { label: 'About', url: '/about' },
  { label: 'News', url: '/news' },
  { label: 'Gallery', url: '/gallery' },
  { label: 'Join us', url: '/join-us' },
  { label: 'Contact', url: '/contact' },
];

const mobileSize = 768;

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

        <Nav navItems={navitems} isMobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>
    </header>
  );
};
