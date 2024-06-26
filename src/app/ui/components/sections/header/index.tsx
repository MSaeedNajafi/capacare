'use client';
import { useState, useEffect } from 'react';
import styles from './index.module.css'; // Import the CSS module
import Nav from '../../parts/navigation';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import classNames from 'classnames';

const navitems = [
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
  // Ensure the mobile menu is closed if it's kept open and the view switches to desktop mode

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > mobileSize) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const router = useRouter();
  const redirect = () => {
    router.push('/');
  };
  return (
    <header className={classNames(styles.header, styles.headerItems)}>
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex cursor-pointer items-center" onClick={redirect}>
          <Image src="/static/capacare_original-1.png" width={150} height={150} alt="Picture of the author" />
        </div>

        <div className="flex items-center space-x-4 lg:space-x-0">
          {/* Hamburger menu button */}
          <button className="focus:outline-none lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <Nav navItems={navitems} isMobile={mobileMenuOpen} />
      </div>
    </header>
  );
}
