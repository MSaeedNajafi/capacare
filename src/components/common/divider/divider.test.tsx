import { render } from '@testing-library/react';
import { Divider } from './index';

describe('Divider', () => {
  test('renders with default classes', () => {
    const { container } = render(<Divider />);
    const divider = container.firstChild as HTMLElement;
    expect(divider).toHaveClass('border-t', 'border-gray-300', 'my-4');
  });

  test('merges custom className with defaults', () => {
    const { container } = render(<Divider className="bg-red-500" />);
    const divider = container.firstChild as HTMLElement;
    expect(divider).toHaveClass('border-t', 'border-gray-300', 'my-4', 'bg-red-500');
  });
});
