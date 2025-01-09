import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { IconItem } from './index';

jest.mock('@/components/common/text', () => ({
  Text: ({ children, variant }: { children: React.ReactNode; variant: string }) => <div data-testid={`text-${variant}`}>{children}</div>,
}));

const MockIcon = ({ className }: { className?: string }) => <svg data-testid="mock-icon" className={className} />;

describe('IconItem', () => {
  it('renders with only required icon prop', () => {
    render(<IconItem icon={MockIcon} />);
    expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
  });

  it('renders with title', () => {
    render(<IconItem icon={MockIcon} title="Test Title" />);
    const title = screen.getByTestId('text-span');
    expect(title).toHaveTextContent('Test Title');
  });

  it('renders with description', () => {
    render(<IconItem icon={MockIcon} title="Test Title" description="Test Description" />);
    const description = screen.getByTestId('text-p');
    expect(description).toHaveTextContent('Test Description');
  });

  it('applies small variant styles correctly', () => {
    render(<IconItem icon={MockIcon} small />);
    const icon = screen.getByTestId('mock-icon');
    expect(icon).toHaveClass('h-4', 'w-4');
  });

  it('applies default (large) styles when small is false', () => {
    render(<IconItem icon={MockIcon} small={false} />);
    const icon = screen.getByTestId('mock-icon');
    expect(icon).toHaveClass('h-6', 'w-6');
  });

  it('renders all elements with proper structure', () => {
    const { container } = render(<IconItem icon={MockIcon} title="Test Title" description="Test Description" />);

    const mainDiv = container.firstChild as HTMLElement;
    expect(mainDiv).toHaveClass('group', 'flex', 'items-center', 'gap-4');
  });
});
