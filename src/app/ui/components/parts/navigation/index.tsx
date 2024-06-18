'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './style.css';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
}

export default function Nav(props: NavProp) {
  const pathname = usePathname();
  return (
    <nav>
      {props.navItems.map((navItem) => (
        <Link className={pathname === navItem.url ? 'active' : null} href={navItem.url} key={navItem.url}>
          {navItem.label}
        </Link>
      ))}
    </nav>
  );
}
