'use client';

import { useEffect, useState } from 'react';
import classNames from 'classnames';
import styles from './header.module.scss';
import { Navigation } from '@/components/navigation';
import { HamburgerMenu } from '@/components/hamburger-menu';
import { Logo } from '@/components/common/logo';
import { getBreakpoint } from '@/lib/utils/get-break-point/get-break-point';

export const navitems = [
  { label: 'Home', url: '/' },
  { label: 'Customisable home', url: '/home2' },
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

export const Header = ({ ...restProps }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { className } = restProps;

  {
    /* This useEffect ensures that the mobile menu (mobileMenuOpen) 
    is closed automatically when the screen is resized to a desktop size 
    */
  }
  useEffect(() => {
    // mobile sile of 768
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
        {/* Todo(Eemeli): Logo should come from Sanity */}
        <Logo src="/static/capacare_original-1.png" width={100} />

        <HamburgerMenu mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

        <Navigation navItems={navitems} isMobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      </div>
    </header>
  );
};
