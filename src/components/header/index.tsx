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
  { label: 'Gallery', url: '/gallery' },
  { label: 'Become a trainer', url: '/become-a-trainer' },
  { label: 'Become a student', url: '/become-a-student' },
  { label: 'Get In Touch', url: '/contact' },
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
