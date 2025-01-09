/**
 * NewsSection Component - A responsive news article grid with adaptive layouts
 *
 * This component implements a responsive layout system for displaying news articles,
 * with different arrangements for mobile, tablet, and desktop views. It intelligently adapts
 * its presentation based on screen size and the number of articles provided.
 *
 * Layout Structure:
 * - Small screens (mobile):
 *   • Displays up to 2 articles in portrait orientation
 *   • Single column layout with vertical stacking
 *
 * - Large screens (tablet and desktop):
 *   • Main content area (70% width): Shows first 2 articles in landscape orientation
 *   • Sidebar area (30% width): Shows third article in portrait orientation (desktop only)
 *   • Articles are arranged in a grid pattern optimized for reading flow
 *
 * Key Features:
 * - Fully responsive design with breakpoint-specific layouts
 * - Progressive enhancement approach to content display
 * - Optimal content presentation for different screen sizes
 * - Optional "More News" section for additional content
 * - Semantic HTML structure for accessibility
 * - Flexible grid system using modern CSS
 *
 * @prop newsArticles - Array of NewsArticle objects to display
 *   - Each article must include: id, title, description, images, and other required metadata
 *   - Articles are displayed in the order provided
 *   - First 2-3 articles are featured prominently based on screen size
 *
 * @prop showMoreNews - Boolean flag to toggle the MoreNewsSection component
 *   - When true, displays additional articles below the main grid
 *   - Uses article IDs from newsArticles to exclude them from "More News"
 *
 * @prop moreArticlesTitle - Optional custom title for the "More News" section
 *   - Passed through to MoreNewsSection when showMoreNews is true
 *
 * Implementation Details:
 * - Uses CSS Grid and Flexbox for layout management
 * - Implements responsive design through Tailwind CSS classes
 * - Handles conditional rendering based on screen size
 * - Manages layout transitions between breakpoints
 * - Uses React Fragment to avoid unnecessary DOM nodes
 */

import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { Fragment } from 'react';
import { MoreNewsSection } from '@/components/news/more-news';

type NewsSectionProps = {
  newsArticles: NewsArticle[];
  showMoreNews: boolean;
  moreArticlesTitle?: string;
};

export const NewsSection = ({ newsArticles, showMoreNews = false, moreArticlesTitle }: NewsSectionProps) => {
  const excludeIds = newsArticles.map((article) => article.id);

  return (
    <div className="flex w-full flex-col">
      {/* Small screens */}
      <div className="flex w-full flex-col gap-6 sm:hidden">
        {newsArticles.map(
          (newsArticle: NewsArticle, index: number) => index < 2 && <NewsCard key={index} content={newsArticle} orientation="portrait" />,
        )}
      </div>

      {/* Large screens */}
      <div className="hidden h-full w-full gap-6 sm:flex">
        {newsArticles.map((newsArticle: NewsArticle, outerIndex: number) => (
          <Fragment key={`${newsArticle.id}-${outerIndex}`}>
            {outerIndex === 0 && (
              <div className="hidden flex-grow basis-[70%] flex-col gap-6 sm:flex">
                {newsArticles.slice(0, 2).map((slicedNewsArticle: NewsArticle, innerIndex: number) => (
                  <NewsCard key={`${slicedNewsArticle.id}-${innerIndex}`} className="basis-1/2" content={slicedNewsArticle} orientation="landscape" />
                ))}
              </div>
            )}

            {outerIndex === 2 && (
              <div className="flex h-auto flex-grow basis-[30%] flex-col gap-6 sm:hidden lg:flex">
                <NewsCard className="flex-grow" content={newsArticle} orientation="portrait" />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {showMoreNews && <MoreNewsSection excludeIds={excludeIds} moreArticlesTitle={moreArticlesTitle} />}
    </div>
  );
};
