// components/DropdownMenu.tsx
import { useState } from 'react';
import { Link } from '@nextui-org/react';
import classNames from 'classnames';
import { FaChevronUp } from 'react-icons/fa';
import styles from './dropdown-menu.module.scss';
import { navItems } from '@/lib/common-types/navItems';
import { usePathname } from 'next/navigation';

interface DropdownMenuProps {
  items: navItems;
  mainLabel: string;
  mainUrl: string;
  isMobileMenuOpen: boolean;
  linkClassNames?: string;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ items, mainLabel, mainUrl, isMobileMenuOpen, linkClassNames }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActiveItem = (url: string) => pathname === url;

  return (
    <div
      className={classNames(styles.dropdown, { [styles.mobileDropdown]: isMobileMenuOpen })}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link href={mainUrl} className={classNames(styles.dropdownToggle, isActiveItem(mainUrl) ? styles.activeItem : styles.inactiveItem)}>
        {mainLabel}
        <FaChevronUp className={classNames(styles.chevron, { [styles.chevronOpen]: isOpen })} />
      </Link>

      {(isOpen || isMobileMenuOpen) && (
        <div className={styles.dropdownMenu}>
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              //   className={linkClassNames}
              className={classNames(styles.dropdownItem, isActiveItem(mainLabel) ? styles.activeItem : styles.inactiveItem)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
