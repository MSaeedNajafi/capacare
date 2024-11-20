import { HeroSection } from '@/lib/common-types/sections/Hero';
import { CarouselSection } from '@/lib/common-types/sections/Carousel';
import { NewsSection } from '@/lib/common-types/sections/News';

export type HomeContent = {
  title: string;
  pageBuilder: Array<HeroSection | CarouselSection | NewsSection>;
};
