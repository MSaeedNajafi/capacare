import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from './index';

describe('ErrorBoundary', () => {
  const mockReset = jest.fn();
  const mockError = new Error('Test error');

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders default error message when no custom message provided', () => {
    render(<ErrorBoundary error={mockError} reset={mockReset} />);

    expect(screen.getByText("We're sorry, but we couldn't load the content.")).toBeInTheDocument();
    expect(screen.getByText('Something went wrong!')).toBeInTheDocument();
  });

  it('renders custom error message when provided', () => {
    const customMessage = 'Custom error message';
    render(<ErrorBoundary error={mockError} reset={mockReset} message={customMessage} />);

    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });

  it('calls reset function when try again button is clicked', () => {
    render(<ErrorBoundary error={mockError} reset={mockReset} />);

    fireEvent.click(screen.getByText('Try again'));
    expect(mockReset).toHaveBeenCalledTimes(1);
  });

  it('logs error to console on mount', () => {
    render(<ErrorBoundary error={mockError} reset={mockReset} />);

    expect(console.error).toHaveBeenCalledWith('Page error:', mockError);
  });

  it('handles error with digest property', () => {
    const errorWithDigest = new Error('Test error') as Error & { digest: string };
    errorWithDigest.digest = 'test-digest';

    render(<ErrorBoundary error={errorWithDigest} reset={mockReset} />);
    expect(console.error).toHaveBeenCalledWith('Page error:', errorWithDigest);
  });
});
