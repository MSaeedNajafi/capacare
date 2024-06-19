import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './nav.module.css';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
}

export default function Nav({ navItems }: NavProp) {
  const pathname = usePathname();

  return (
    <div className={styles.container}>
      {navItems.map((navItem, index) => (
        <Link key={index} href={navItem.url} className={`${styles.navLink} ${pathname === navItem.url ? styles.activeItem : styles.inactiveItem}`}>
          {navItem.label.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
