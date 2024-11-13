import { SanityImageType } from '@/lib/common-types/image';

export type BecomeATrainerPageContent = {
  becomeTrainerTitle: string;
  becomeTrainerSubtitle: string;
  featuredImage: {
    image: SanityImageType;
    alt: string;
  };
};
