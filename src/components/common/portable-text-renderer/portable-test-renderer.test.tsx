import { render } from '@testing-library/react';
import { PortableTextRenderer } from './index';
import { PortableTextBlock } from '@portabletext/react';

jest.mock('@/components/sanity-image', () => ({
  SanityImage: ({ imageAlt, className }: any) => <img data-testid="sanity-image" alt={imageAlt} className={className} />,
}));

jest.mock('@/components/common/portable-text-renderer/gradient-wrapper', () => ({
  GradientWrapper: ({ children }: any) => <div data-testid="gradient-wrapper">{children}</div>,
}));

jest.mock('@/components/common/portable-text-renderer/icon-item', () => ({
  IconItem: ({ icon: Icon, title, description, small }: any) => (
    <div data-testid="icon-item" data-small={small}>
      <Icon data-testid="icon" />
      {title && <div data-testid="icon-title">{title}</div>}
      {description && <div data-testid="icon-description">{description}</div>}
    </div>
  ),
}));

test('renders text marks (em, strong, underline)', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'block',
      children: [
        {
          _type: 'span',
          text: 'Styled',
          marks: ['em', 'strong', 'underline'],
        },
      ],
      style: 'normal',
      _key: '4',
      markDefs: [],
    },
  ];

  const { container } = render(<PortableTextRenderer value={value} />);
  const spans = container.querySelectorAll('span');

  expect(spans[0]).toHaveClass('span', 'font-bold');
  expect(spans[1]).toHaveClass('span', 'italic');
  expect(spans[2]).toHaveClass('span', 'underline');
  expect(spans[2]).toHaveTextContent('Styled');
});

test('renders blockquote', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'block',
      children: [{ _type: 'span', text: 'Quote' }],
      style: 'blockquote',
      _key: '5',
      markDefs: [],
    },
  ];

  const { container } = render(<PortableTextRenderer value={value} />);
  const blockquote = container.querySelector('blockquote');
  expect(blockquote).toHaveClass('blockquote');
  expect(blockquote).toHaveTextContent('Quote');
});

test('renders spacing block', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'spacing',
      // @ts-ignore
      size: 'md',
      _key: '6',
    },
  ];

  const { container } = render(<PortableTextRenderer value={value} />);
  expect(container.firstChild).toHaveClass('my-8');
});

test('renders accessible image', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'accessibleImage',
      // @ts-ignore
      alt: 'Test image',
      caption: 'Test caption',
      image: {
        asset: {
          _ref: 'image-123',
          _type: 'reference',
        },
      },
      _key: '7',
    },
  ];

  const { getByTestId, getByText } = render(<PortableTextRenderer value={value} />);
  expect(getByTestId('sanity-image')).toHaveAttribute('alt', 'Test image');
  expect(getByText('Test caption')).toBeInTheDocument();
});

test('renders content wrapper', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'contentWrapper',
      // @ts-ignore
      content: [
        {
          _type: 'block',
          children: [{ _type: 'span', text: 'Wrapped content' }],
          style: 'normal',
          _key: '8',
          markDefs: [],
        },
      ],
      _key: '9',
    },
  ];

  const { getByTestId, getByText } = render(<PortableTextRenderer value={value} />);
  expect(getByTestId('gradient-wrapper')).toBeInTheDocument();
  expect(getByText('Wrapped content')).toBeInTheDocument();
});

test('renders icon item', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'iconItem',
      // @ts-ignore
      icon: 'MdPreview',
      title: 'Icon Title',
      description: 'Icon Description',
      small: true,
      _key: '10',
    },
  ];

  const { getByTestId } = render(<PortableTextRenderer value={value} />);
  const iconItem = getByTestId('icon-item');
  expect(iconItem).toHaveAttribute('data-small', 'true');
  expect(getByTestId('icon-title')).toHaveTextContent('Icon Title');
  expect(getByTestId('icon-description')).toHaveTextContent('Icon Description');
});

test('renders numbered list', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'block',
      children: [{ _type: 'span', text: 'List item' }],
      style: 'normal',
      level: 1,
      listItem: 'number',
      _key: '11',
      markDefs: [],
    },
  ];

  const { container } = render(<PortableTextRenderer value={value} />);
  expect(container.querySelector('ol')).toHaveClass('list-decimal');
});

test('renders separator', () => {
  const value: PortableTextBlock[] = [
    {
      _type: 'block',
      style: 'separator',
      _key: '12',
      children: [],
      markDefs: [],
    },
  ];

  const { container } = render(<PortableTextRenderer value={value} />);
  expect(container.querySelector('hr')).toBeInTheDocument();
});
