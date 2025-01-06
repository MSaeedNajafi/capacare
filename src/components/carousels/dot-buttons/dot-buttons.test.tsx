import { render, fireEvent, screen } from '@testing-library/react';
import { DotButtons } from './index';

describe('DotButtons', () => {
  const mockOnDotClick = jest.fn();
  const defaultProps = {
    currentSlide: 0,
    totalSlides: 3,
    onDotClick: mockOnDotClick,
  };

  beforeEach(() => {
    mockOnDotClick.mockClear();
  });

  test('renders correct number of dots', () => {
    render(<DotButtons {...defaultProps} />);
    const dots = screen.getAllByRole('button');
    expect(dots).toHaveLength(3);
  });

  test('marks current slide dot as active', () => {
    render(<DotButtons {...defaultProps} />);
    const dots = screen.getAllByRole('button');

    expect(dots[0]).toHaveAttribute('aria-current', 'true');
    expect(dots[1]).toHaveAttribute('aria-current', 'false');
    expect(dots[2]).toHaveAttribute('aria-current', 'false');
  });

  test('calls onDotClick with correct index when clicked', () => {
    render(<DotButtons {...defaultProps} />);
    const dots = screen.getAllByRole('button');

    fireEvent.click(dots[1]);
    expect(mockOnDotClick).toHaveBeenCalledWith(1);
  });

  test('applies custom position class when provided', () => {
    render(<DotButtons {...defaultProps} position="bottom-8" />);
    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain('bottom-8');
  });

  test('applies default position class when not provided', () => {
    render(<DotButtons {...defaultProps} />);
    const nav = screen.getByRole('navigation');
    expect(nav.className).toContain('bottom-4');
  });

  test('has correct accessibility attributes', () => {
    render(<DotButtons {...defaultProps} />);
    const nav = screen.getByRole('navigation');
    const dots = screen.getAllByRole('button');

    expect(nav).toHaveAttribute('aria-label', 'Carousel navigation');
    expect(dots[0]).toHaveAttribute('aria-label', 'Go to slide 1');
  });
});
