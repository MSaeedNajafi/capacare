import { HeroSection } from '@/lib/common-types/sections/Hero';
import { CarouselSection } from '@/lib/common-types/sections/Carousel';
import { NewsSection } from '@/lib/common-types/sections/News';
import { FormSection } from '@/lib/common-types/sections/Form';
import { GallerySection } from '@/lib/common-types/sections/Gallery';

export type HomeContent = {
  title: string;
  pageBuilder: Array<HeroSection | CarouselSection | NewsSection | FormSection | GallerySection>;
};
