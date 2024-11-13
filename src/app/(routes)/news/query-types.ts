import { SanityImageType } from '@/lib/common-types/image';

export type NewsPageContent = {
  donateTitle: string;
  donateSubtitle: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
};
