import { Link } from '@nextui-org/react';
import styles from './navigation.module.scss';
import classNames from 'classnames';

interface MobileAccordionProps {
  childMenu: {
    label: string;
    url: string;
  }[];
  closeDropdown: () => void;
}

export const MobileAccordion = ({ childMenu, closeDropdown }: MobileAccordionProps) => {
  return (
    <div className={classNames('flex flex-col')}>
      {childMenu.map((child, index) => (
        <Link key={index} href={child.url} className={styles.dropdownItem} onClick={closeDropdown}>
          {child.label[0].toUpperCase() + child.label.slice(1)}
        </Link>
      ))}
    </div>
  );
};
