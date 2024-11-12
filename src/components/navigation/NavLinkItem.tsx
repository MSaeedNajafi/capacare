import { Link } from '@nextui-org/react';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { FaChevronDown } from 'react-icons/fa6';
import { useEffect, useState } from 'react';
import { Dropdown } from './Dropdown';
import { MobileAccordion } from './MobileAccordion';

interface NavLinkItemProps {
  label: string;
  url?: string;
  childMenu?: {
    label: string;
    url: string;
  }[];
  isMobileMenuOpen: boolean;
  size?: 'sm' | 'md' | 'lg';
  onCloseMenu: () => void;
}

export const NavLinkItem = ({ label, url, childMenu, isMobileMenuOpen, size, onCloseMenu }: NavLinkItemProps) => {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  const isActive = pathname === url || (childMenu && childMenu.some((child) => pathname === child.url));
  const linkClassNames = classNames(
    isMobileMenuOpen ? styles.navLinkMobile : styles.navLink,
    isActive ? (isMobileMenuOpen ? styles.activeItemMobile : styles.activeItem) : isMobileMenuOpen ? styles.inactiveItemMobile : styles.inactiveItem,
  );

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) {
      setDropdownOpen(false);
    }
  }, [isMobileMenuOpen]);

  return (
    <div
      className={classNames(styles.navItem, isMobileMenuOpen ? 'flex flex-col' : '')}
      onMouseEnter={!isMobileMenuOpen ? toggleDropdown : undefined}
      onMouseLeave={!isMobileMenuOpen ? toggleDropdown : undefined}
    >
      <Link
        href={!childMenu ? url : undefined}
        className={classNames(linkClassNames, 'self-center')}
        onClick={() => {
          if (!childMenu) {
            onCloseMenu();
          } else if (isMobileMenuOpen) {
            toggleDropdown();
          }
        }}
        size={size}
      >
        <span className={classNames(styles.linkText, dropdownOpen ? 'text-success-500' : '')}>{label[0].toUpperCase() + label.slice(1)}</span>
        {childMenu && (
          <FaChevronDown
            size={12}
            className={classNames(styles.chevron, {
              [styles.chevronOpen]: dropdownOpen,
              [styles.activeChevron]: isActive || dropdownOpen,
            })}
            onClick={(e) => {
              e.preventDefault();
              toggleDropdown();
            }}
          />
        )}
      </Link>

      {childMenu && (
        <>
          {!isMobileMenuOpen && (
            <Dropdown childMenu={childMenu} isMobileMenuOpen={isMobileMenuOpen} size={size} closeDropdown={onCloseMenu} isOpen={dropdownOpen} />
          )}
          {isMobileMenuOpen && dropdownOpen && <MobileAccordion childMenu={childMenu} closeDropdown={onCloseMenu} />}
        </>
      )}
    </div>
  );
};
