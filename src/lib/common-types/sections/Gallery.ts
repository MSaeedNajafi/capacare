import { GalleryItem } from '@/lib/common-types/gallery-item';

export type GallerySection = {
  _type: 'gallery';
  _key: string;
  _ref: string;
  galleryData: {
    galleryTitle: string;
    gallerySubtitle: string;
    galleryItems: GalleryItem[];
  };
};
