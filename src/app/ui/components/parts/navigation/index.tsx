import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './style.css';

interface NavProp {
  navItems: {
    label: string;
    url: string;
  }[];
}

export default function Nav({ navItems }: NavProp) {
  const pathname = usePathname();

  return (
    <div className="container">
      {navItems.map((navItem, index) => (
        <Link
          key={index}
          href={navItem.url}
          className={` ${pathname === navItem.url ? 'active-item' : 'inactive-item'}`}
          style={{
            margin: '0 20px',
            borderRadius: '0',
            padding: '10px 0',
            paddingBottom: '10px',
          }}
        >
          {navItem.label.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
