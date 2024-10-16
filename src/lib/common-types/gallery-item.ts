import { SanityImageType } from './image';

export type GalleryItem = {
  title: string;
  subtitle: string;
  description: string;
  imageMedia: {
    image: SanityImageType;
    alt: string;
  };
};
