import { render } from '@testing-library/react';
import { PortableTextRenderer } from './index';
import { PortableTextBlock } from '@portabletext/react';

jest.mock('@/components/common/text', () => ({
  Text: ({ children, variant = 'p', className }: any) => (
    <div data-testid="text" data-variant={variant} className={className}>
      {children}
    </div>
  ),
}));

jest.mock('@/components/common/anchor-link', () => ({
  AnchorLink: ({ children, href, isExternal }: any) => (
    <a data-testid="link" href={href} data-external={isExternal}>
      {children}
    </a>
  ),
}));

describe('PortableTextRenderer', () => {
  test('renders basic text blocks', () => {
    const value: PortableTextBlock[] = [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Test content',
          },
        ],
        style: 'normal',
        _key: '1',
        markDefs: [],
      },
    ];

    const { getByTestId } = render(<PortableTextRenderer value={value} />);
    const text = getByTestId('text');
    expect(text).toHaveTextContent('Test content');
    expect(text).toHaveAttribute('data-variant', 'p');
  });

  test('renders heading blocks', () => {
    const value: PortableTextBlock[] = [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Heading',
          },
        ],
        style: 'h2',
        _key: '2',
        markDefs: [],
      },
    ];

    const { getByTestId } = render(<PortableTextRenderer value={value} />);
    expect(getByTestId('text')).toHaveAttribute('data-variant', 'h2');
  });

  test('renders links', () => {
    const value: PortableTextBlock[] = [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Link',
            marks: ['link-1'],
          },
        ],
        markDefs: [
          {
            _key: 'link-1',
            _type: 'link',
            href: 'https://example.com',
          },
        ],
        _key: '3',
        style: 'normal',
      },
    ];

    const { getByTestId } = render(<PortableTextRenderer value={value} />);
    const link = getByTestId('link');
    expect(link).toHaveAttribute('href', 'https://example.com');
  });
});
