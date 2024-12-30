import { SanityImageData } from './image';

export type NewsArticle = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  publishedAt: string;
  slug: {
    current: string;
  };
  featuredImage: SanityImageData;
  portableTextEditor: any[];
  authorName: string;
  authorAvatar?: SanityImageData;
};
