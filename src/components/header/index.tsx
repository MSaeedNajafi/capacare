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
  { label: 'What We Do', url: '/about' },
  { label: 'News', url: '/news' },
  { label: 'gallery', url: '/gallery' },
  {
    label: 'Get In Touch',
    url: '/contact',
  },
  {
    label: 'Join Us',
    url: '',
    children: [
      { label: 'become a trainer', url: '/become-a-trainer' },
      { label: 'become a student', url: '/become-a-student' },
    ],
  },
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
    <header className={classNames(className, styles.header)}>
      <div className={styles.headerContainer}>
        <Logo src="/static/capacare_original-1.png" width={100} />

        {isMobileView && <HamburgerMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />}

        <Navigation navItems={navitems} isMobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>
    </header>
  );
};
