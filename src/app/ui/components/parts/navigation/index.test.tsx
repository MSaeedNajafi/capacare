import { render } from '@testing-library/react';
import Nav from './index';
import { usePathname } from 'next/navigation';

// Mocking usePathname hook
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

describe('Nav component', () => {
  it('renders nav items and highlights the active one', () => {
    (usePathname as jest.Mock).mockReturnValue('/active-url');
    const navItems = [
      { label: 'Home', url: '/' },
      { label: 'About', url: '/about' },
      { label: 'Active', url: '/active-url' },
    ];

    const { getByText } = render(<Nav navItems={navItems} />);

    expect(getByText('Home').closest('a')).not.toHaveClass('active');
    expect(getByText('About').closest('a')).not.toHaveClass('active');
    expect(getByText('Active').closest('a')).toHaveClass('active');
  });
});
