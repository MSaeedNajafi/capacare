import { render, screen } from '@testing-library/react';
import { NewsCard } from './index';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';
import { formatDate } from '@/lib/utils/format-date/format-date';

jest.mock('@/lib/utils/get-sanity-image-url/get-sanity-image-url');
jest.mock('@/lib/utils/format-date/format-date');
jest.mock('@/components/sanity-image', () => ({
  SanityImage: ({ imageAlt }: { imageAlt: string }) => <img alt={imageAlt} data-testid="sanity-image" />,
}));
jest.mock('@/components/common/ellipsized-text/ellipsized-text', () => ({
  EllipsizedText: ({ children }: { children: React.ReactNode }) => <div data-testid="ellipsized-text">{children}</div>,
}));
jest.mock('@nextui-org/react', () => ({
  Card: ({ children, className, classNames }: any) => (
    <div className={className} data-testid="nextui-card" data-classnames={JSON.stringify(classNames)}>
      {children}
    </div>
  ),
  CardHeader: ({ children }: any) => <div data-testid="card-header">{children}</div>,
  CardBody: ({ children }: any) => <div data-testid="card-body">{children}</div>,
  CardFooter: ({ children }: any) => <div data-testid="card-footer">{children}</div>,
  Avatar: ({ src, showFallback }: any) => <div data-testid="avatar" data-src={src} data-show-fallback={String(showFallback)} />,
  Chip: ({ children }: any) => <div data-testid="date-chip">{children}</div>,
}));

const mockNewsArticle = {
  id: 'test-article-1',
  title: 'Test Article Title',
  subtitle: 'Test Subtitle',
  description: 'Test article description that might be quite long and need ellipsis',
  publishedAt: '2024-01-08',
  slug: {
    current: 'test-article-slug',
  },
  featuredImage: {
    asset: {
      _ref: 'image-ref',
      _type: 'reference',
    },
    alt: 'Test Image Alt Text',
  },
  portableTextEditor: [],
  authorName: 'Test Author',
  authorAvatar: {
    asset: {
      _ref: 'avatar-ref',
      _type: 'reference',
    },
    alt: 'Author Avatar Alt',
  },
};

describe('NewsCard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (getUrlForSanityImage as jest.Mock).mockImplementation((asset) => {
      return asset
        ? {
            url: () => 'https://test-image-url.com',
          }
        : null;
    });
    (formatDate as jest.Mock).mockReturnValue('January 8, 2024');
  });

  describe('Layout Rendering', () => {
    test('renders in landscape orientation with correct classes', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);

      const card = screen.getByTestId('nextui-card');
      const classNames = JSON.parse(card.getAttribute('data-classnames') || '{}');

      expect(classNames.base).toContain('flex-row');
      expect(screen.getByTestId('sanity-image')).toBeInTheDocument();
    });

    test('renders in portrait orientation with correct classes', () => {
      render(<NewsCard content={mockNewsArticle} orientation="portrait" />);

      const card = screen.getByTestId('nextui-card');
      const classNames = JSON.parse(card.getAttribute('data-classnames') || '{}');

      expect(classNames.base).toContain('flex-col');
      expect(screen.getByTestId('sanity-image')).toBeInTheDocument();
    });

    test('applies custom className when provided', () => {
      const customClass = 'custom-test-class';
      render(<NewsCard content={mockNewsArticle} orientation="landscape" className={customClass} />);

      const card = screen.getByTestId('nextui-card');
      expect(card.className).toContain(customClass);
    });
  });

  describe('Content Rendering', () => {
    test('displays article title correctly', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);
      expect(screen.getByText(mockNewsArticle.title)).toBeInTheDocument();
    });

    test('displays article description in ellipsized text', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);
      const ellipsizedText = screen.getByTestId('ellipsized-text');
      expect(ellipsizedText).toHaveTextContent(mockNewsArticle.description);
    });

    test('formats and displays publication date', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);
      expect(formatDate).toHaveBeenCalledWith(mockNewsArticle.publishedAt);
      expect(screen.getByTestId('date-chip')).toBeInTheDocument();
    });

    test('displays author name correctly', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);
      expect(screen.getByText(mockNewsArticle.authorName)).toBeInTheDocument();
    });

    test('falls back to "Capacare" when author name is missing', () => {
      const articleWithoutAuthor = {
        ...mockNewsArticle,
        authorName: '',
      };
      render(<NewsCard content={articleWithoutAuthor} orientation="landscape" />);
      expect(screen.getByText('Capacare')).toBeInTheDocument();
    });
  });

  describe('Avatar Handling', () => {
    test('renders avatar with correct source when available', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);

      const avatar = screen.getByTestId('avatar');
      expect(avatar.getAttribute('data-src')).toBe('https://test-image-url.com');
      expect(avatar.getAttribute('data-show-fallback')).toBe('false');
    });

    test('shows fallback avatar when author avatar is missing', () => {
      const articleWithoutAvatar = {
        ...mockNewsArticle,
        authorAvatar: undefined,
      };

      (getUrlForSanityImage as jest.Mock).mockImplementation(() => null);

      render(<NewsCard content={articleWithoutAvatar} orientation="landscape" />);

      const avatar = screen.getByTestId('avatar');
      expect(avatar.getAttribute('data-show-fallback')).toBe('true');
    });
  });

  describe('Navigation', () => {
    test('renders link button with correct article slug', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);

      const link = screen.getByRole('button');
      expect(link).toHaveAttribute('href', `/news/${mockNewsArticle.slug.current}`);
    });
  });

  describe('Image Handling', () => {
    test('passes correct image props to SanityImage component', () => {
      render(<NewsCard content={mockNewsArticle} orientation="landscape" />);

      const image = screen.getByTestId('sanity-image');
      expect(image).toHaveAttribute('alt', mockNewsArticle.featuredImage.alt);
    });
  });
});
