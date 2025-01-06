import { render, screen } from '@testing-library/react';
import { DetailItem } from './index';
import '@testing-library/jest-dom';

describe('DetailItem', () => {
  const defaultProps = {
    label: 'Test Label',
    value: 'Test Value',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders label and value', () => {
    render(<DetailItem {...defaultProps} />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
    expect(screen.getByText('Test Value')).toBeInTheDocument();
  });

  it('applies inline grid layout by default', () => {
    const { container } = render(<DetailItem {...defaultProps} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('grid', 'grid-cols-[6.25rem,1fr]', 'items-baseline', 'gap-2');
  });

  it('renders in block layout when inline is false', () => {
    const { container } = render(<DetailItem {...defaultProps} inline={false} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).not.toHaveClass('grid', 'grid-cols-[6.25rem,1fr]');
    expect(screen.getByText('Test Value')).toHaveClass('mt-1.5');
  });

  it('applies correct margin classes', () => {
    const { container } = render(<DetailItem {...defaultProps} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('mb-3', 'sm:mb-4');
  });

  it('renders label with correct styles', () => {
    render(<DetailItem {...defaultProps} />);
    const label = screen.getByText('Test Label');
    expect(label).toHaveClass('font-bold', 'text-primary-400');
  });

  it('renders value with correct styles', () => {
    render(<DetailItem {...defaultProps} />);
    const value = screen.getByText('Test Value');
    expect(value).toHaveClass('text-white');
  });
});
