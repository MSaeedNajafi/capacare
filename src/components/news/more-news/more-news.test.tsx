import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MoreNewsSection } from './index';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { useBreakpoint } from '@/hooks/use-breakpoint';

// Mock the external dependencies
jest.mock('@/lib/sanity/frontend-client', () => ({
  frontendClient: {
    fetch: jest.fn(),
  },
}));

jest.mock('@/hooks/use-breakpoint', () => ({
  useBreakpoint: jest.fn(),
}));

// Mock the NextUI Spinner component
jest.mock('@nextui-org/spinner', () => ({
  Spinner: () => <div data-testid="spinner">Loading...</div>,
}));

// Mock NewsCard component to help with testing orientation
jest.mock('@/components/news/news-card', () => ({
  // @ts-ignore
  NewsCard: ({ orientation }) => (
    <div data-testid="news-card" data-orientation={orientation}>
      Test Article
    </div>
  ),
}));

// Sample test data
const mockArticles = [
  {
    id: '1',
    title: 'Test Article 1',
    slug: 'test-article-1',
    publishedAt: '2024-01-01',
    excerpt: 'Test excerpt 1',
    featuredImage: { url: 'test1.jpg', alt: 'Test 1' },
  },
  {
    id: '2',
    title: 'Test Article 2',
    slug: 'test-article-2',
    publishedAt: '2024-01-02',
    excerpt: 'Test excerpt 2',
    featuredImage: { url: 'test2.jpg', alt: 'Test 2' },
  },
].map((article) => ({
  ...article,
  _type: 'article',
  author: { name: 'Test Author' },
  categories: [],
}));

describe('MoreNewsSection Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useBreakpoint as jest.Mock).mockReturnValue(false);
  });

  test('renders loading state initially', async () => {
    (frontendClient.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  test('renders articles after successful fetch', async () => {
    (frontendClient.fetch as jest.Mock).mockResolvedValue(mockArticles);

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    await waitFor(() => {
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
    });

    const articles = screen.getAllByTestId('news-card');
    expect(articles).toHaveLength(2);
  });

  test('handles fetch error gracefully', async () => {
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (frontendClient.fetch as jest.Mock).mockRejectedValue(new Error('Fetch failed'));

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalled();
    });

    consoleErrorSpy.mockRestore();
  });

  test('loads more articles when clicking load more button', async () => {
    const manyArticles = Array.from({ length: 10 }, (_, i) => ({
      ...mockArticles[0],
      id: String(i),
      title: `Test Article ${i}`,
    }));

    (frontendClient.fetch as jest.Mock).mockResolvedValue(manyArticles);

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    await waitFor(() => {
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
    });

    // Initially should show 5 articles (ITEMS_PER_PAGE)
    expect(screen.getAllByTestId('news-card')).toHaveLength(5);

    // Click load more
    await act(async () => {
      fireEvent.click(screen.getByText('Load More Articles'));
    });

    await waitFor(() => {
      expect(screen.getAllByTestId('news-card')).toHaveLength(10);
    });
  });

  test('handles mobile breakpoint correctly', async () => {
    (useBreakpoint as jest.Mock).mockReturnValue(true);
    (frontendClient.fetch as jest.Mock).mockResolvedValue(mockArticles);

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    await waitFor(() => {
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
    });

    // Verify that NewsCard components are rendered with portrait orientation
    const newsCards = screen.getAllByTestId('news-card');
    newsCards.forEach((card) => {
      expect(card).toHaveAttribute('data-orientation', 'portrait');
    });
  });

  test('excludes specified article IDs from fetch', async () => {
    const excludeIds = ['excluded-1', 'excluded-2'];

    await act(async () => {
      render(<MoreNewsSection excludeIds={excludeIds} />);
    });

    await waitFor(() => {
      expect(frontendClient.fetch).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ excludeIds }));
    });
  });

  test('displays custom section title when provided', async () => {
    (frontendClient.fetch as jest.Mock).mockResolvedValue(mockArticles);
    const customTitle = 'Custom Section Title';

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} moreArticlesTitle={customTitle} />);
    });

    expect(screen.getByText(customTitle)).toBeInTheDocument();
  });

  test('shows correct article count', async () => {
    (frontendClient.fetch as jest.Mock).mockResolvedValue(mockArticles);

    await act(async () => {
      render(<MoreNewsSection excludeIds={[]} />);
    });

    await waitFor(() => {
      expect(screen.getByText(`${mockArticles.length} articles`)).toBeInTheDocument();
    });
  });
});
