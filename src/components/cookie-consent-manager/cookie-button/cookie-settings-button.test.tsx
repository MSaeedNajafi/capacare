import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { CookieSettingsButton } from './cookie-settings-button';

jest.mock('react-icons/md', () => ({
  MdSettings: () => <div data-testid="settings-icon" />,
}));

describe('CookieSettingsButton', () => {
  const mockOpenSettings = jest.fn();

  beforeEach(() => {
    mockOpenSettings.mockClear();
  });

  it('renders with default props', () => {
    render(<CookieSettingsButton onOpenSettings={mockOpenSettings} />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Cookie Settings');
    expect(button.className).toContain('fixed');
    expect(screen.getByTestId('settings-icon')).toBeInTheDocument();
  });

  it('triggers onOpenSettings when clicked', () => {
    render(<CookieSettingsButton onOpenSettings={mockOpenSettings} />);

    fireEvent.click(screen.getByRole('button'));
    expect(mockOpenSettings).toHaveBeenCalledTimes(1);
  });

  it('renders with inline variant', () => {
    render(<CookieSettingsButton onOpenSettings={mockOpenSettings} variant="inline" />);

    const button = screen.getByRole('button');
    expect(button.className).not.toContain('fixed');
  });

  it('applies custom className', () => {
    const customClass = 'custom-class';
    render(<CookieSettingsButton onOpenSettings={mockOpenSettings} className={customClass} />);

    expect(screen.getByRole('button')).toHaveClass(customClass);
  });

  it('maintains base styling with custom className', () => {
    render(<CookieSettingsButton onOpenSettings={mockOpenSettings} className="custom-class" />);

    const button = screen.getByRole('button');
    expect(button.className).toContain('flex');
    expect(button.className).toContain('items-center');
    expect(button.className).toContain('bg-danger-500');
  });
});
