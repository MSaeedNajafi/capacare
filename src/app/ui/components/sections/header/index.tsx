'use client';
import { useState, useEffect } from 'react';
import styles from './index.module.css';
import Nav from '../../parts/navigation';
import classNames from 'classnames';
import { HamburgerMenu } from '../../elements/HamburgerMenu';
import Logo from '../../elements/Logo';

export const navitems = [
  { label: 'Home', url: '/' },
  { label: 'About', url: '/about' },
  { label: 'News', url: '/news' },
  { label: 'Gallery', url: '/gallery' },
  { label: 'Join us', url: '/join-us' },
  { label: 'Contact', url: '/contact' },
];

const mobileSize = 768;

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= mobileSize);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth <= mobileSize;
      setIsMobileView(isMobile);
      if (!isMobile) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={classNames(styles.header, styles.headerItems)}>
      <div className={styles.headerContainer}>
        <Logo src="/static/capacare_original-1.png" width={150} height={150} />

        {isMobileView && <HamburgerMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />}

        <Nav navItems={navitems} isMobileMenuOpen={mobileMenuOpen} />
      </div>
    </header>
  );
}
