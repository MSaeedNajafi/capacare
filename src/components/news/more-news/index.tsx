'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { client } from '@/lib/sanity/client';
import { moreArticles } from '@/lib/sanity/queries/more-articles';
import { Text } from '@/components/common/text';

type MoreNewsSectionProps = {
  excludeIds: string[];
  className?: string;
};

export const MoreNewsSection = ({ excludeIds, className = '' }: MoreNewsSectionProps) => {
  const [allArticles, setAllArticles] = useState<NewsArticle[]>([]);
  const [displayedArticles, setDisplayedArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const ITEMS_PER_PAGE = 10;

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
      <Text variant="h2">More News</Text>

      {displayedArticles.map((article) => (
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
