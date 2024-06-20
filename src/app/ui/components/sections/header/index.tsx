'use client';
import { useState } from 'react';
import classNames from 'classnames'; // Import classnames library
import styles from './header.module.css'; // Import the CSS module
import Nav from '../../parts/navigation';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Header() {
  const navitems = [
    { label: 'Home', url: '/' },
    { label: 'About', url: '/about' },
    { label: 'News', url: '/news' },
    { label: 'Gallery', url: '/gallery' },
    { label: 'Join us', url: '/join-us' },
    { label: 'Contact', url: '/contact' },
  ];

  // State to manage the mobile menu visibility
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

        {/* Navigation menu */}
        <nav
          className={` absolute left-0 top-full w-1/2  bg-white  lg:relative lg:flex lg:w-auto lg:bg-transparent lg:text-gray-900 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        >
          <Nav navItems={navitems} isMobile={mobileMenuOpen} />
        </nav>
      </div>
    </header>
  );
}
