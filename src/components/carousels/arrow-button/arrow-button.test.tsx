import { render, screen, fireEvent } from '@testing-library/react';
import { Arrow, ArrowType } from './index';

describe('Arrow Component', () => {
  const mockOnClick = jest.fn();

  beforeEach(() => {
    mockOnClick.mockClear();
  });

  it('renders with correct arrow type', () => {
    render(<Arrow disabled={false} arrowType={ArrowType.left} onClick={mockOnClick} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(screen.getByText('Left Arrow')).toBeInTheDocument();
  });

  it('applies disabled styles when disabled', () => {
    const { container } = render(<Arrow disabled={true} arrowType={ArrowType.right} onClick={mockOnClick} />);
    const arrow = container.firstChild as HTMLElement;
    expect(arrow.className).toContain('opacity-50');
    expect(arrow.className).toContain('cursor-not-allowed');
  });

  it('applies dark theme when arrowDark is true', () => {
    const { container } = render(<Arrow disabled={false} arrowType={ArrowType.up} arrowDark={true} onClick={mockOnClick} />);
    const arrow = container.firstChild as HTMLElement;
    expect(arrow.className).toContain('text-black');
  });

  it('triggers onClick when enabled and clicked', () => {
    render(<Arrow disabled={false} arrowType={ArrowType.down} onClick={mockOnClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('renders correct positioning classes for left/right arrows', () => {
    const { rerender, container } = render(<Arrow disabled={false} arrowType={ArrowType.left} onClick={mockOnClick} />);
    expect(container.firstChild).toHaveClass('left-0');

    rerender(<Arrow disabled={false} arrowType={ArrowType.right} onClick={mockOnClick} />);
    expect(container.firstChild).toHaveClass('right-0');
  });
});
