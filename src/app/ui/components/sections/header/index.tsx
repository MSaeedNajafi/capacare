'use client';
import { useState } from 'react';
import './style.css';
import Nav from '../../parts/navigation';
import Image from 'next/image';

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

  return (
    <header className="fixed left-0 top-0 z-50 h-24 w-full bg-gray-900 text-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center">
          <Image src="/static/capacare_original-1.png" width={150} height={150} alt="Picture of the author" />
        </div>

        <div className="flex items-center space-x-4 lg:space-x-0">
          {/* Hamburger menu button */}
          <button className="focus:outline-none lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
          className={`absolute left-0 top-full w-full bg-gray-900 text-white lg:relative lg:flex lg:w-auto lg:bg-transparent lg:text-gray-900 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        >
          <Nav navItems={navitems} />
        </nav>
      </div>
    </header>
  );
}
