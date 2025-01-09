import { render, screen } from '@testing-library/react';
import { NewsSection } from './index';

// Mock the child components
jest.mock('@/components/news/news-card', () => ({
  NewsCard: ({ content, orientation }: any) => (
    <div data-testid="news-card" data-article-id={content.id} data-orientation={orientation}>
      {content.title}
    </div>
  ),
}));

jest.mock('@/components/news/more-news', () => ({
  MoreNewsSection: ({ excludeIds, moreArticlesTitle }: any) => (
    <div data-testid="more-news-section" data-exclude-ids={JSON.stringify(excludeIds)}>
      More News: {moreArticlesTitle}
    </div>
  ),
}));

// Sample test data
const mockArticles = [
  {
    id: 'article-1',
    title: 'First Article',
    subtitle: 'First Subtitle',
    description: 'First Description',
    publishedAt: '2024-01-01',
    slug: { current: 'first-article' },
    featuredImage: {
      asset: { _ref: 'image-1', _type: 'reference' },
      alt: 'First Image',
    },
    portableTextEditor: [],
    authorName: 'Author One',
  },
  {
    id: 'article-2',
    title: 'Second Article',
    subtitle: 'Second Subtitle',
    description: 'Second Description',
    publishedAt: '2024-01-02',
    slug: { current: 'second-article' },
    featuredImage: {
      asset: { _ref: 'image-2', _type: 'reference' },
      alt: 'Second Image',
    },
    portableTextEditor: [],
    authorName: 'Author Two',
  },
  {
    id: 'article-3',
    title: 'Third Article',
    subtitle: 'Third Subtitle',
    description: 'Third Description',
    publishedAt: '2024-01-03',
    slug: { current: 'third-article' },
    featuredImage: {
      asset: { _ref: 'image-3', _type: 'reference' },
      alt: 'Third Image',
    },
    portableTextEditor: [],
    authorName: 'Author Three',
  },
];

describe('NewsSection Component', () => {
  describe('Mobile Layout', () => {
    test('renders up to 2 articles in portrait orientation for small screens', () => {
      const { container } = render(<NewsSection newsArticles={mockArticles} showMoreNews={false} />);

      // Find the mobile container using the class directly
      const mobileContainer = container.querySelector('.sm\\:hidden');
      expect(mobileContainer).toBeInTheDocument();

      // Get all cards within the mobile container
      const mobileCards = Array.from(mobileContainer?.querySelectorAll('[data-testid="news-card"]') || []);
      expect(mobileCards).toHaveLength(2);

      mobileCards.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation', 'portrait');
      });
    });
  });

  describe('Desktop Layout', () => {
    test('renders main content with landscape orientation', () => {
      const { container } = render(<NewsSection newsArticles={mockArticles} showMoreNews={false} />);

      const mainContentContainer = container.querySelector('.basis-\\[70\\%\\]');
      expect(mainContentContainer).toBeInTheDocument();

      const landscapeCards = Array.from(mainContentContainer?.querySelectorAll('[data-testid="news-card"]') || []);
      expect(landscapeCards).toHaveLength(2);
      expect(landscapeCards[0]).toHaveAttribute('data-article-id', 'article-1');
      expect(landscapeCards[1]).toHaveAttribute('data-article-id', 'article-2');
      landscapeCards.forEach((card) => {
        expect(card).toHaveAttribute('data-orientation', 'landscape');
      });
    });

    test('renders sidebar article in portrait orientation', () => {
      const { container } = render(<NewsSection newsArticles={mockArticles} showMoreNews={false} />);

      const sidebarContainer = container.querySelector('.basis-\\[30\\%\\]');
      expect(sidebarContainer).toBeInTheDocument();

      const sidebarCard = sidebarContainer?.querySelector('[data-testid="news-card"]');
      expect(sidebarCard).toHaveAttribute('data-article-id', 'article-3');
      expect(sidebarCard).toHaveAttribute('data-orientation', 'portrait');
    });
  });

  describe('More News Section', () => {
    test('renders MoreNewsSection when showMoreNews is true', () => {
      render(<NewsSection newsArticles={mockArticles} showMoreNews={true} moreArticlesTitle="Custom More News Title" />);

      const moreNewsSection = screen.getByTestId('more-news-section');
      expect(moreNewsSection).toBeInTheDocument();
      expect(moreNewsSection).toHaveTextContent('Custom More News Title');
    });

    test('does not render MoreNewsSection when showMoreNews is false', () => {
      render(<NewsSection newsArticles={mockArticles} showMoreNews={false} />);
      expect(screen.queryByTestId('more-news-section')).not.toBeInTheDocument();
    });

    test('passes correct exclude IDs to MoreNewsSection', () => {
      render(<NewsSection newsArticles={mockArticles} showMoreNews={true} />);

      const moreNewsSection = screen.getByTestId('more-news-section');
      const excludeIds = JSON.parse(moreNewsSection.getAttribute('data-exclude-ids') || '[]');
      expect(excludeIds).toEqual(mockArticles.map((article) => article.id));
    });
  });

  describe('Edge Cases', () => {
    test('handles fewer than 3 articles gracefully', () => {
      const twoArticles = mockArticles.slice(0, 2);
      const { container } = render(<NewsSection newsArticles={twoArticles} showMoreNews={false} />);

      const mobileContainer = container.querySelector('.sm\\:hidden');
      const mobileCards = Array.from(mobileContainer?.querySelectorAll('[data-testid="news-card"]') || []);
      expect(mobileCards).toHaveLength(2);

      const mainContent = container.querySelector('.basis-\\[70\\%\\]');
      const landscapeCards = Array.from(mainContent?.querySelectorAll('[data-testid="news-card"]') || []);
      expect(landscapeCards).toHaveLength(2);

      // The sidebar should not be rendered with fewer articles
      const sidebarContainer = container.querySelector('.basis-\\[30\\%\\]');
      const sidebarCards = Array.from(sidebarContainer?.querySelectorAll('[data-testid="news-card"]') || []);
      expect(sidebarCards).toHaveLength(0);
    });

    test('handles empty articles array', () => {
      const { container } = render(<NewsSection newsArticles={[]} showMoreNews={false} />);
      const cards = container.querySelectorAll('[data-testid="news-card"]');
      expect(cards).toHaveLength(0);
    });
  });
});
