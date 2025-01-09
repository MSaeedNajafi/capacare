import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './index';
import { CustomButtonColor } from './enums';

describe('Button Component', () => {
  test('renders button with default props', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('bg-primary-500');
  });

  test('renders as link when href is provided', () => {
    render(
      <Button href="/test" isLinkButton>
        Link Button
      </Button>,
    );
    const link = screen.getByRole('button');
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/test');
  });

  test('applies correct classes for different colors', () => {
    const { rerender } = render(<Button color={CustomButtonColor.Secondary}>Secondary</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-transparent');

    rerender(<Button color={CustomButtonColor.Success}>Success</Button>);
    expect(screen.getByRole('button')).toHaveClass('bg-success-500');
  });

  test('handles loading state correctly', () => {
    render(<Button isLoading>Submit</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toBeDisabled();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('handles disabled state correctly', () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveClass('pointer-events-none');
  });

  test('renders with icons correctly', () => {
    const StartIcon = () => <span data-testid="start-icon">→</span>;
    const EndIcon = () => <span data-testid="end-icon">←</span>;

    render(
      <Button startContentIcon={<StartIcon />} endContentIcon={<EndIcon />}>
        With Icons
      </Button>,
    );

    expect(screen.getByTestId('start-icon')).toBeInTheDocument();
    expect(screen.getByTestId('end-icon')).toBeInTheDocument();
  });

  test('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('applies size classes correctly', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);
    expect(screen.getByRole('button')).toHaveClass('h-8');

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByRole('button')).toHaveClass('h-12');
  });

  test('applies radius classes correctly', () => {
    const { rerender } = render(<Button radius="full">Rounded</Button>);
    expect(screen.getByRole('button')).toHaveClass('rounded-full');

    rerender(<Button radius="none">Square</Button>);
    expect(screen.getByRole('button')).toHaveClass('rounded-none');
  });

  test('renders icon-only button correctly', () => {
    render(
      <Button isIconOnly>
        <span data-testid="icon">✓</span>
      </Button>,
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveClass('items-center', 'justify-center');
  });

  test('handles external links correctly', () => {
    render(
      <Button href="https://example.com" target="_blank" isLinkButton>
        External Link
      </Button>,
    );
    const link = screen.getByRole('button');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
