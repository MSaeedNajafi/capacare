import { GalleryItem } from '@/lib/common-types/gallery-item';
import { sectionColors } from '@/components/section';

export type GallerySection = {
  _type: 'gallerySection';
  _key: string;
  _ref: string;
  galleryData: {
    title: string;
    subtitle: string;
    background: sectionColors;
    galleryItems: GalleryItem[];
  };
};
