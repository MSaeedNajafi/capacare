import { Link } from '@nextui-org/react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { Button } from '../common/button';
import { FaChevronDown, FaHeart } from 'react-icons/fa6';
import { CustomButtonColor } from '@/components/common/button/enums';
import { useState } from 'react';

interface NavProp {
  navItems: {
    label: string;
    url: string;
    children?: { label: string; url: string }[];
  }[];
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const Navigation = ({ navItems, isMobileMenuOpen, setMobileMenuOpen, size = 'md' }: NavProp) => {
  const [dropdownOpen, setDropdownOpen] = useState<number | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const activeItemClass = isMobileMenuOpen ? styles.activeItemMobile : styles.activeItem;
  const inactiveItemClass = isMobileMenuOpen ? styles.inactiveItemMobile : styles.inactiveItem;
  const classesNavLink = classNames({
    [styles.navLinkMobile]: isMobileMenuOpen,
    [styles.navLink]: !isMobileMenuOpen,
  });
  const classMobileOrDesktop = classNames({
    [styles.mobileView]: isMobileMenuOpen,
    [styles.desktopView]: !isMobileMenuOpen,
  });

  const handleNavClick = () => {
    if (isMobileMenuOpen) {
      setMobileMenuOpen(false);
    }
    setDropdownOpen(null);
  };

  return (
    <nav className={classMobileOrDesktop}>
      <div className={classNames(styles.container, isMobileMenuOpen ? 'px-6' : '')}>
        <div className={styles.linkContainer}>
          {navItems.map((navItem, index) => {
            const isActive = pathname === navItem.url || (navItem.children && navItem.children.some((child) => pathname === child.url));
            const linkClassNames = classNames(classesNavLink, isActive ? activeItemClass : inactiveItemClass);
            return (
              <div key={index} className={styles.navItem} onMouseEnter={() => setDropdownOpen(index)} onMouseLeave={() => setDropdownOpen(null)}>
                <Link
                  href={navItem.url}
                  className={linkClassNames}
                  onClick={() => {
                    handleNavClick();
                    if (navItem.children && !isMobileMenuOpen) {
                      setDropdownOpen(index);
                    }
                  }}
                  size={size}
                >
                  <span className={styles.linkText}>{navItem.label[0].toUpperCase() + navItem.label.slice(1)}</span>
                  {/* Chevron Icon with Rotation */}
                  {navItem.children && (
                    <FaChevronDown
                      size={12}
                      className={classNames(styles.chevron, {
                        [styles.chevronOpen]: dropdownOpen === index,
                        [styles.activeChevron]: isActive || dropdownOpen === index,
                      })}
                    />
                  )}
                </Link>

                {/* Desktop dropdown */}
                {navItem.children && !isMobileMenuOpen && (
                  <div
                    className={classNames(styles.dropdown, {
                      [styles.dropdownOpen]: dropdownOpen === index, // Only open specific dropdown
                    })}
                  >
                    {navItem.children.map((child, childIndex) => (
                      <Link
                        key={childIndex}
                        href={child.url}
                        className={classNames(styles.dropdownItem, pathname === child.url ? styles.activeItem : styles.inactiveItem)}
                        onClick={() => handleNavClick()}
                        size={size}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Mobile dropdown  */}
                {navItem.children && !isMobileMenuOpen && (
                  <div
                    className={classNames(styles.dropdown, {
                      [styles.dropdownOpen]: dropdownOpen === index, // Only open specific dropdown
                    })}
                  >
                    {navItem.children.map((child, childIndex) => (
                      <Link
                        key={childIndex}
                        href={child.url}
                        className={classNames(styles.dropdownItem, pathname === child.url ? styles.activeItem : styles.inactiveItem)}
                        onClick={() => handleNavClick()}
                        size={size}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <Button
          color={CustomButtonColor.Primary}
          size="md"
          isDonateButton
          endContentIcon={<FaHeart />}
          onClick={() => router.push('/donate')}
          className={classNames(isMobileMenuOpen ? 'w-full' : '', 'shadow-lg')}
        >
          Donate
        </Button>
      </div>
    </nav>
  );
};
