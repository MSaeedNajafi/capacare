import { NewsArticle } from '@/lib/common-types/news';
import { sectionColors } from '@/components/section';

export type NewsSection = {
  _type: 'newsSection';
  _key: string;
  _ref: string;
  newsData: {
    title: string;
    subtitle: string;
    showMoreArticles: boolean;
    moreArticlesTitle?: string;
    background: sectionColors;
    news: NewsArticle[];
  };
};
