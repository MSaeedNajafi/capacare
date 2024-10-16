import { SanityImageType } from './image';

export type GalleryItem = {
  _id: string;
  title: string;
  subtitle: string;
  imageDescription: string;
  imageMedia: {
    image: SanityImageType;
    alt: string;
  };
};
