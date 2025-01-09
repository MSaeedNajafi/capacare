import { render, screen, fireEvent } from '@testing-library/react';
import { StripeConsentPlaceholder } from './stripe-consent-placeholder';

describe('StripeConsentPlaceholder', () => {
  it('renders all required elements correctly', () => {
    render(<StripeConsentPlaceholder />);

    // Check if the heading is present
    expect(
      screen.getByRole('heading', {
        name: /cookie consent required/i,
      }),
    ).toBeInTheDocument();

    // Check if the explanation text is present
    expect(screen.getByText(/to process payments securely through stripe/i)).toBeInTheDocument();

    // Check if the button is present
    expect(
      screen.getByRole('button', {
        name: /configure cookie settings/i,
      }),
    ).toBeInTheDocument();
  });

  it('dispatches custom event when cookie settings button is clicked', () => {
    // Create a spy to monitor window.dispatchEvent
    const dispatchEventSpy = jest.spyOn(window, 'dispatchEvent');

    render(<StripeConsentPlaceholder />);

    // Find and click the button
    const button = screen.getByRole('button', {
      name: /configure cookie settings/i,
    });
    fireEvent.click(button);

    // Verify that the custom event was dispatched
    expect(dispatchEventSpy).toHaveBeenCalledWith(expect.any(CustomEvent));

    // Verify the event name
    const dispatchedEvent = dispatchEventSpy.mock.calls[0][0];
    expect(dispatchedEvent.type).toBe('openCookieSettings');

    // Clean up the spy
    dispatchEventSpy.mockRestore();
  });

  it('applies correct Tailwind CSS classes', () => {
    render(<StripeConsentPlaceholder />);

    // Check container styling
    const container = screen.getByRole('heading').parentElement;
    expect(container).toHaveClass('rounded-lg', 'bg-white', 'p-6', 'text-center');

    const button = screen.getByRole('button');
    expect(button).toHaveClass('rounded-md', 'bg-primary', 'px-4', 'py-2', 'text-white', 'transition-colors', 'hover:bg-primary/90');
  });
});
