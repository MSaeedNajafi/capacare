import { Link } from '@nextui-org/react';
import { usePathname } from 'next/navigation';
import styles from './navigation.module.scss';
import classNames from 'classnames';

interface DropdownProps {
  childMenu: {
    label: string;
    url: string;
  }[];
  isMobileMenuOpen: boolean;
  size?: 'sm' | 'md' | 'lg';
  closeDropdown: () => void;
  isOpen: boolean;
}

export const Dropdown = ({ childMenu, isMobileMenuOpen, size, closeDropdown, isOpen }: DropdownProps) => {
  const pathname = usePathname();

  return (
    <div
      className={classNames(
        styles.dropdown,
        {
          [styles.dropdownOpen]: isOpen,
        },
        isMobileMenuOpen ? 'mt-10 self-center' : '',
      )}
    >
      {childMenu.map((child, childIndex) => (
        <Link
          key={childIndex}
          href={child.url}
          className={classNames(styles.dropdownItem, pathname === child.url ? styles.activeItem : styles.inactiveItem)}
          onPress={closeDropdown}
          size={size}
        >
          {child.label[0].toUpperCase() + child.label.slice(1)}
        </Link>
      ))}
    </div>
  );
};
