'use client';

import { useState, useEffect } from 'react';
import { Spinner } from '@nextui-org/spinner';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { client } from '@/lib/sanity/client';
import { moreArticles } from '@/lib/sanity/queries/more-articles';
import { Text } from '@/components/common/text';
import { useBreakpoint } from '@/hooks/useBreakpoint';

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
      const articles = await client.fetch(moreArticles, {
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
      <Text variant="h2">{moreArticlesTitle}</Text>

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
