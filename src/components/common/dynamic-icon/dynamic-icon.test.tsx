import { render } from '@testing-library/react';
import { DynamicIcon } from './index';

jest.mock('react-icons/md', () => ({
  MdHome: (props: any) => <div data-testid="md-home" {...props} />,
}));

describe('DynamicIcon', () => {
  test('renders null when no iconName provided', () => {
    const { container } = render(<DynamicIcon />);
    expect(container.firstChild).toBeNull();
  });

  test('renders null when invalid iconName provided', () => {
    const { container } = render(<DynamicIcon iconName="InvalidIcon" />);
    expect(container.firstChild).toBeNull();
  });

  test('renders icon when valid iconName provided', () => {
    const { getByTestId } = render(<DynamicIcon iconName="MdHome" />);
    expect(getByTestId('md-home')).toBeInTheDocument();
  });

  test('passes through additional props', () => {
    const { getByTestId } = render(<DynamicIcon iconName="MdHome" data-testid="md-home" className="text-red-500" />);
    const icon = getByTestId('md-home');
    expect(icon).toHaveClass('text-red-500');
  });
});
