import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { NewsCard } from '@/components/news/news-card';
import { NewsArticle } from '@/lib/common-types/news';
import { Fragment } from 'react';
import { MoreNewsSection } from '@/components/news/more-news';

type NewsSectionProps = {
  newsArticles: NewsArticle[];
  showMoreNews?: boolean;
};

export const NewsSection = ({ newsArticles, showMoreNews = true }: NewsSectionProps) => {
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

      {!showMoreNews && (
        <Button isLinkButton href="/news" className="mt-16 w-fit md:mt-24" color={CustomButtonColor.Success}>
          See more
        </Button>
      )}

      {showMoreNews && <MoreNewsSection excludeIds={excludeIds} />}
    </div>
  );
};
