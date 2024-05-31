import './style.css';
import Nav from '../../parts/navigation';

export default function Header() {
  const navitems = [
    { label: 'Home', url: '/' },
    { label: 'Who We Are', url: '/who-we-are' },
    { label: 'What We Do', url: '/what-we-do' },
    { label: 'Support Us', url: '/support-us' },
    { label: 'Contact', url: '/contact' },
  ];
  return (
    <header>
      <Nav navItems={navitems} />
    </header>
  );
}
