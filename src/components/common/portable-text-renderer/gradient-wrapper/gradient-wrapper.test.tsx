import { render } from '@testing-library/react';
import { GradientWrapper } from './index';

describe('GradientWrapper', () => {
  test('renders with default styles', () => {
    const { container } = render(<GradientWrapper>Content</GradientWrapper>);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('rounded-xl', 'bg-gradient-to-br', 'from-gray-50', 'to-gray-100', 'p-6', 'shadow-inner');
  });

  test('combines custom className with defaults', () => {
    const { container } = render(<GradientWrapper className="mt-4">Content</GradientWrapper>);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('mt-4');
    expect(wrapper).toHaveClass('rounded-xl');
  });
});
