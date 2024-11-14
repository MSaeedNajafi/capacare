'use client';

import { useState } from 'react';
import classNames from 'classnames';
import styles from './header.module.scss';
import { Navigation } from '@/components/navigation';
import { HamburgerMenu } from '@/components/hamburger-menu';
import { Logo } from '@/components/common/logo';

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

export const Header = ({ ...restProps }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { className } = restProps;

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
