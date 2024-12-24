'use client';

import { useState } from 'react';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { useCallback } from 'react';
import { client } from '@/lib/sanity/client';
import { moreArticles, totalArticlesCount } from '@/lib/sanity/queries/more-articles';
import { Text } from '@/components/common/text';

type MoreNewsSectionProps = {
  excludeIds: string[];
  className?: string;
};

export const MoreNewsSection = ({ excludeIds, className = '' }: MoreNewsSectionProps) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(0);
  const ITEMS_PER_PAGE = 10;

  const loadMoreArticles = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    try {
      const start = page * ITEMS_PER_PAGE;
      const end = start + ITEMS_PER_PAGE;

      const [newArticles, total] = await Promise.all([
        client.fetch(moreArticles, {
          excludeIds,
          start,
          end,
        }),
        page === 0 ? client.fetch(totalArticlesCount, { excludeIds }) : Promise.resolve(null),
      ]);

      const uniqueNewArticles = newArticles.filter(
        (newArticle: NewsArticle) => !articles.some((existingArticle) => existingArticle.slug === newArticle.slug),
      );

      if (uniqueNewArticles.length > 0) {
        setArticles((prev) => [...prev, ...uniqueNewArticles]);
      }

      setPage((prev) => prev + 1);

      if (page === 0) {
        setHasMore(total > ITEMS_PER_PAGE);
      } else {
        setHasMore(newArticles.length === ITEMS_PER_PAGE && uniqueNewArticles.length > 0);
      }
    } catch (error) {
      console.error('Error loading more articles:', error);
    } finally {
      setIsLoading(false);
    }
  }, [excludeIds, page, isLoading, hasMore, articles]);

  loadMoreArticles();

  return (
    <div className={`mt-16 flex w-full flex-col gap-6 ${className}`}>
      <Text variant="h2">More News</Text>

      {articles.map((article) => (
        <NewsCard key={article.id} content={article} orientation="landscape" className="w-full" />
      ))}

      {hasMore && (
        <Button onClick={loadMoreArticles} className="mt-8 w-fit self-center" color={CustomButtonColor.Success} disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Load More Articles'}
        </Button>
      )}
    </div>
  );
};
