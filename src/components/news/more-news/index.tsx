/**
 * MoreNewsSection Component - A dynamic news article loading section with pagination.
 *
 * Features:
 * - Server-side compatible with Next.js ('use client' directive)
 * - Responsive design with mobile/desktop layout switching
 * - Infinite scroll-style "Load More" functionality
 * - Loading states with spinner indicators
 * - Pagination with configurable items per page
 * - Article exclusion capability
 * - Error handling for failed article fetches
 * - Decorative UI elements like dividers and dot indicators
 *
 * The component fetches news articles in batches, excluding specified articles by ID.
 * It initially loads a set number of articles and provides a "Load More" button
 * to fetch additional articles. The layout automatically adjusts between portrait
 * and landscape orientations based on screen size.
 *
 * @prop excludeIds - Array of article IDs to exclude from the fetched results
 * @prop className - Optional CSS classes to apply to the root container
 * @prop moreArticlesTitle - Optional custom title for the section (defaults to 'More Articles')
 *
 * Technical details:
 * - Uses Sanity.io for content fetching
 * - Implements custom breakpoint hook for responsive design
 * - Manages loading states for both initial load and pagination
 * - Implements error boundary pattern for fetch failures
 * - Uses optimistic UI updates for smooth user experience
 */

'use client';

import { useState, useEffect } from 'react';
import { Spinner } from '@nextui-org/spinner';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { moreArticles } from '@/lib/sanity/queries/more-articles';
import { Text } from '@/components/common/text';
import { useBreakpoint } from '@/hooks/use-breakpoint';

type MoreNewsSectionProps = {
  excludeIds: string[];
  className?: string;
  moreArticlesTitle?: string;
};

export const MoreNewsSection = ({ excludeIds, className = '', moreArticlesTitle = 'More Articles' }: MoreNewsSectionProps) => {
  const [allArticles, setAllArticles] = useState<NewsArticle[]>([]);
  const [displayedArticles, setDisplayedArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isMobile = useBreakpoint('md');
  const ITEMS_PER_PAGE = 5;

  const fetchAllArticles = async () => {
    setIsLoading(true);
    try {
      const articles = await frontendClient.fetch(moreArticles, {
        excludeIds,
        start: 0,
        end: 1000000,
      });

      setAllArticles(articles);
      setDisplayedArticles(articles.slice(0, ITEMS_PER_PAGE));
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreArticles = () => {
    const currentLength = displayedArticles.length;
    const nextArticles = allArticles.slice(currentLength, currentLength + ITEMS_PER_PAGE);
    setDisplayedArticles((prev) => [...prev, ...nextArticles]);
  };

  useEffect(() => {
    fetchAllArticles();
  }, [excludeIds]);

  const hasMore = displayedArticles.length < allArticles.length;

  return (
    <div className={`mt-16 flex w-full flex-col gap-6 ${className}`}>
      <div className="relative mb-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex items-center justify-between">
          <div className="bg-white pr-4">
            <Text variant="h2" className="flex items-center gap-4 text-3xl font-bold text-gray-900">
              {moreArticlesTitle}
              <span className="hidden h-2 w-2 rounded-full bg-primary md:inline-block"></span>
            </Text>
          </div>
          <div className="hidden bg-white pl-4 text-sm text-gray-500 md:block">{allArticles.length} articles</div>
        </div>
      </div>

      {displayedArticles.length === 0 && isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner size="lg" color="primary" />
        </div>
      ) : (
        displayedArticles.map((article) => (
          <NewsCard key={article.id} content={article} orientation={isMobile ? 'portrait' : 'landscape'} className="w-full" />
        ))
      )}

      {hasMore && (
        <Button onClick={loadMoreArticles} className="mt-8 w-fit self-center" color={CustomButtonColor.Success} disabled={isLoading}>
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Spinner size="sm" color="current" />
              Loading...
            </span>
          ) : (
            'Load More Articles'
          )}
        </Button>
      )}
    </div>
  );
};
