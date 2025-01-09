import { render, screen } from '@testing-library/react';
import { InformationCard } from './index';
import '@testing-library/jest-dom';

jest.mock('@nextui-org/react', () => ({
  Card: ({ children, className }: any) => <div className={className}>{children}</div>,
  CardBody: ({ children, className }: any) => <div className={className}>{children}</div>,
}));

jest.mock('@/components/common/portable-text-renderer', () => ({
  PortableTextRenderer: ({ value }: any) => <div data-testid="portable-text">{JSON.stringify(value)}</div>,
}));

jest.mock('@/components/common/text', () => ({
  Text: ({ children, variant }: any) => (
    <div data-testid="text" data-variant={variant}>
      {children}
    </div>
  ),
}));

jest.mock('@/components/common/dynamic-icon', () => ({
  DynamicIcon: ({ iconName, className }: any) => <div data-testid="dynamic-icon" data-icon={iconName} className={className}></div>,
}));

describe('InformationCard', () => {
  const mockContent = [
    {
      _type: 'block',
      children: [
        {
          _type: 'span',
          text: 'Test content',
          marks: [],
        },
      ],
      markDefs: [],
      style: 'normal',
    },
  ];

  it('renders with all props provided', () => {
    render(<InformationCard icon="test-icon" title="Test Title" content={mockContent} className="custom-class" />);

    expect(screen.getByTestId('dynamic-icon')).toHaveAttribute('data-icon', 'test-icon');
    expect(screen.getByTestId('text')).toHaveTextContent('Test Title');
    expect(screen.getByTestId('portable-text')).toBeInTheDocument();
    expect(screen.getByTestId('portable-text')).toHaveTextContent(JSON.stringify(mockContent));
  });

  it('renders without optional props', () => {
    render(<InformationCard content={mockContent} />);

    expect(screen.getByTestId('portable-text')).toBeInTheDocument();
    expect(screen.queryByTestId('dynamic-icon')).toBeNull();
    expect(screen.queryByTestId('text')).toBeNull();
  });

  it('applies custom className correctly', () => {
    render(<InformationCard content={mockContent} className="custom-test-class" />);

    const cardElement = screen.getByText(JSON.stringify(mockContent)).closest('.bg-white');
    expect(cardElement).toHaveClass('custom-test-class');
  });

  it('maintains default styling when no className is provided', () => {
    render(<InformationCard content={mockContent} />);

    const cardElement = screen.getByText(JSON.stringify(mockContent)).closest('.bg-white');
    expect(cardElement).toHaveClass('bg-white');
  });

  it('renders icon with correct styling', () => {
    render(<InformationCard icon="test-icon" content={mockContent} />);

    const icon = screen.getByTestId('dynamic-icon');
    expect(icon).toHaveClass('h-5', 'w-5', 'text-primary-500');
  });
});
