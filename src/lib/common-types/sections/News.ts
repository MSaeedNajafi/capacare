import { NewsArticle } from '@/lib/common-types/news';

export type NewsSection = {
  _type: 'newsSection';
  _key: string;
  _ref: string;
  newsData: {
    title: string;
    subtitle: string;
    news: NewsArticle[];
  };
};
