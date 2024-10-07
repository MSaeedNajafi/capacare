import { SanityImageType } from './image';

export type NewsArticle = {
  id: string;
  publishedDate: string;
  title: string;
  description: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
  authorName: string;
  authorAvatar: {
    image: SanityImageType;
  };
  slug: {
    current: string;
  };
  portableTextEditor: string;
};
