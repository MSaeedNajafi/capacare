import { render, screen, fireEvent } from '@testing-library/react';
import { HamburgerMenu } from './index';
import styles from './hamburger-menu.module.scss';

describe('HamburgerMenu', () => {
  const mockSetMobileMenuOpen = jest.fn();

  beforeEach(() => {
    mockSetMobileMenuOpen.mockClear();
  });

  it('renders without crashing', () => {
    render(<HamburgerMenu mobileMenuOpen={false} setMobileMenuOpen={mockSetMobileMenuOpen} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('toggles menu state when clicked', () => {
    render(<HamburgerMenu mobileMenuOpen={false} setMobileMenuOpen={mockSetMobileMenuOpen} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockSetMobileMenuOpen).toHaveBeenCalledWith(true);
  });

  it('applies correct classes when menu is closed', () => {
    render(<HamburgerMenu mobileMenuOpen={false} setMobileMenuOpen={mockSetMobileMenuOpen} />);
    const bars = screen.getByRole('button').getElementsByClassName(styles.bar);
    Array.from(bars).forEach((bar) => {
      expect(bar).not.toHaveClass(styles.bar1Open);
      expect(bar).not.toHaveClass(styles.bar2Open);
      expect(bar).not.toHaveClass(styles.bar3Open);
    });
  });

  it('applies correct classes when menu is open', () => {
    render(<HamburgerMenu mobileMenuOpen={true} setMobileMenuOpen={mockSetMobileMenuOpen} />);
    const bars = screen.getByRole('button').getElementsByClassName(styles.bar);
    expect(bars[0]).toHaveClass(styles.bar1Open);
    expect(bars[1]).toHaveClass(styles.bar2Open);
    expect(bars[2]).toHaveClass(styles.bar3Open);
  });
});
