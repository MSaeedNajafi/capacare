import { render, screen } from '@testing-library/react';
import { EmbeddedVippsPayment } from './index';
import '@testing-library/jest-dom';

describe('EmbeddedVippsPayment', () => {
  test('renders with default values when no props are provided', () => {
    render(<EmbeddedVippsPayment />);

    // Check if default title is present
    const title = screen.getByRole('heading', { name: 'Donate with Vipps' });
    expect(title).toBeInTheDocument();

    // Check if default message is present
    const message = screen.getByText('Contact us if you would like to donate with Vipps');
    expect(message).toBeInTheDocument();
  });

  test('renders with custom payment method values', () => {
    const customPaymentMethod = {
      method: 'vipps',
      vipps_title: 'Custom Vipps Title',
      vipps_message: 'Custom Vipps Message',
    };

    render(<EmbeddedVippsPayment paymentMethod={customPaymentMethod} />);

    // Check if custom title is present
    const title = screen.getByRole('heading', { name: 'Custom Vipps Title' });
    expect(title).toBeInTheDocument();

    // Check if custom message is present
    const message = screen.getByText('Custom Vipps Message');
    expect(message).toBeInTheDocument();
  });

  test('renders with correct structure and styling', () => {
    render(<EmbeddedVippsPayment />);

    // Check if the card container has the correct background class
    // NextUI Card renders as a div with specific classes
    const card = screen.getByText('Donate with Vipps').closest('div[class*="bg-white"]');
    expect(card).toBeInTheDocument();
    expect(card).toHaveClass('bg-white');

    // Check if title has correct heading styling
    const heading = screen.getByRole('heading', { name: 'Donate with Vipps' });
    expect(heading).toHaveClass('mb-6');

    // Check if message has correct text styling
    const message = screen.getByText('Contact us if you would like to donate with Vipps');
    expect(message).toHaveClass('text-gray-600');
  });

  test('handles partial payment method props correctly', () => {
    const partialPaymentMethod = {
      method: 'vipps',
      vipps_title: 'Custom Title Only',
    };

    render(<EmbeddedVippsPayment paymentMethod={partialPaymentMethod} />);

    // Check if custom title is used
    const title = screen.getByRole('heading', { name: 'Custom Title Only' });
    expect(title).toBeInTheDocument();

    // Check if default message is used as fallback
    const message = screen.getByText('Contact us if you would like to donate with Vipps');
    expect(message).toBeInTheDocument();
  });

  test('meets accessibility requirements', () => {
    render(<EmbeddedVippsPayment />);

    // Verify heading level and accessibility
    const heading = screen.getByRole('heading', { name: 'Donate with Vipps' });
    expect(heading.tagName).toBe('H4');

    // Verify text content is present and styled for readability
    const message = screen.getByText('Contact us if you would like to donate with Vipps');
    expect(message).toHaveClass('text-gray-600');

    // Verify the container is keyboard-navigable
    const container = heading.closest('div[tabindex]');
    expect(container).toHaveAttribute('tabindex', '-1');
  });
});
