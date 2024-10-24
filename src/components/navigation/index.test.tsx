import { render } from '@testing-library/react';
import { Navigation } from './index';
import { usePathname } from 'next/navigation';

// Mocking usePathname hook
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
}));

describe('Navigation component', () => {
  it('renders nav items and highlights the active one', () => {
    (usePathname as jest.Mock).mockReturnValue('/active-url');
    const navItems = [
      { label: 'Home', url: '/' },
      { label: 'About', url: '/about' },
      { label: 'Active', url: '/active-url' },
    ];

    const { getByText } = render(<Navigation navItems={navItems} isMobileMenuOpen={false} setMobileMenuOpen={() => {}} />);

    expect(getByText('Home').closest('a')).not.toHaveClass('activeItem');
    expect(getByText('About').closest('a')).not.toHaveClass('activeItem');
    expect(getByText('Active').closest('a')).toHaveClass('activeItem');
  });
});
