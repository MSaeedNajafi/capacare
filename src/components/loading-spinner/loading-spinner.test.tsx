import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from './loading-spinner';

describe('LoadingSpinner', () => {
  it('renders without crashing', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('is accessible with correct ARIA attributes', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByLabelText('Loading');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('role', 'status');
  });

  it('has correct styling classes', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('h-8', 'w-8', 'animate-spin', 'rounded-full', 'border-4', 'border-primary', 'border-t-transparent');
  });

  it('is centered within container', () => {
    render(<LoadingSpinner />);
    const container = screen.getByRole('status').parentElement;
    expect(container).toHaveClass('flex', 'h-48', 'items-center', 'justify-center');
  });
});
