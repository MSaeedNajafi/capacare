import { Link } from '@nextui-org/react';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';
import { FaChevronDown } from 'react-icons/fa6';
import { useState } from 'react';
import { Dropdown } from './Dropdown';

interface NavLinkItemProps {
  label: string;
  url?: string;
  chilMenu?: {
    label: string;
    url: string;
  }[];
  isMobileMenuOpen: boolean;
  size?: 'sm' | 'md' | 'lg';
  onCloseMenu: () => void;
  index: number;
}
export const NavLinkItem = ({ label, url, chilMenu, isMobileMenuOpen, size, onCloseMenu, index }: NavLinkItemProps) => {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  const isActive = pathname === url || (chilMenu && chilMenu.some((child) => pathname === child.url));
  const linkClassNames = classNames(
    isMobileMenuOpen ? styles.navLinkMobile : styles.navLink,
    isActive ? (isMobileMenuOpen ? styles.activeItemMobile : styles.activeItem) : isMobileMenuOpen ? styles.inactiveItemMobile : styles.inactiveItem,
  );

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <div
      className={classNames(styles.navItem, isMobileMenuOpen ? 'flex flex-col' : '')}
      onMouseEnter={!isMobileMenuOpen ? toggleDropdown : undefined}
      onMouseLeave={!isMobileMenuOpen ? toggleDropdown : undefined}
    >
      <Link
        href={chilMenu ? undefined : url}
        className={linkClassNames}
        onClick={() => {
          if (!chilMenu) {
            onCloseMenu();
          } else if (!isMobileMenuOpen) {
            toggleDropdown();
          }
        }}
        size={size}
      >
        <span className={styles.linkText}>{label[0].toUpperCase() + label.slice(1)}</span>
        {chilMenu && (
          <FaChevronDown
            size={12}
            className={classNames(styles.chevron, {
              [styles.chevronOpen]: dropdownOpen,
              [styles.activeChevron]: isActive || dropdownOpen,
            })}
          />
        )}
      </Link>
      {chilMenu && <Dropdown chilMenu={chilMenu} isMobileMenuOpen={isMobileMenuOpen} size={size} closeDropdown={onCloseMenu} isOpen={dropdownOpen} />}
    </div>
  );
};
