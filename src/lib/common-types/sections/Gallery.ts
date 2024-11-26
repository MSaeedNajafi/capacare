import { GalleryItem } from '@/lib/common-types/gallery-item';
import { sectionColors } from '@/components/section';

export type GallerySection = {
  _type: 'gallery';
  _key: string;
  _ref: string;
  galleryData: {
    galleryTitle: string;
    gallerySubtitle: string;
    background: sectionColors;
    galleryItems: GalleryItem[];
  };
};
