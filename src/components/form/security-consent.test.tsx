import { render, screen, fireEvent } from '@testing-library/react';
import { ReCaptchaConsentPlaceholder } from './security-consent-placeholder';

jest.mock('react-icons/fa6', () => ({
  FaShieldHalved: () => <div data-testid="shield-icon" />,
}));

describe('ReCaptchaConsentPlaceholder', () => {
  let dispatchEventSpy: jest.SpyInstance<boolean, [event: Event], any>;

  beforeEach(() => {
    // Setup window.dispatchEvent spy
    dispatchEventSpy = jest.spyOn(window, 'dispatchEvent');
  });

  afterEach(() => {
    // Clean up spy
    dispatchEventSpy.mockRestore();
  });

  it('renders all components correctly', () => {
    render(<ReCaptchaConsentPlaceholder />);

    // Check for shield icon
    expect(screen.getByTestId('shield-icon')).toBeInTheDocument();

    // Check for heading
    expect(screen.getByText('Security Verification Required')).toBeInTheDocument();

    // Check for description text
    expect(screen.getByText(/To protect our contact form/)).toBeInTheDocument();

    // Check for button
    expect(screen.getByRole('button', { name: /Configure Cookie Settings/i })).toBeInTheDocument();
  });

  it('dispatches openCookieSettings event when button is clicked', () => {
    render(<ReCaptchaConsentPlaceholder />);

    const button = screen.getByRole('button', { name: /Configure Cookie Settings/i });
    fireEvent.click(button);

    // Verify event dispatch
    expect(dispatchEventSpy).toHaveBeenCalledTimes(1);
    expect(dispatchEventSpy).toHaveBeenCalledWith(expect.any(CustomEvent));

    const dispatchedEvent = dispatchEventSpy.mock.calls[0][0];
    expect(dispatchedEvent.type).toBe('openCookieSettings');
  });

  it('applies correct styling classes', () => {
    render(<ReCaptchaConsentPlaceholder />);

    // Check container styling
    const container = screen.getByRole('button').closest('div');
    expect(container).toHaveClass('rounded-lg', 'border', 'border-gray-200', 'bg-white', 'p-6');

    // Check button styling
    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-md', 'bg-primary-500', 'px-4', 'py-2', 'text-white');
  });
});
