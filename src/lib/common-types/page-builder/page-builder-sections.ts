import { HeroSection } from '@/lib/common-types/page-builder/sections/Hero';
import { NewsSection } from '@/lib/common-types/page-builder/sections/News';
import { FormSection } from '@/lib/common-types/page-builder/sections/Form';
import { GallerySection } from '@/lib/common-types/page-builder/sections/Gallery';
import { CarouselSection } from '@/lib/common-types/page-builder/sections/Carousel';
import { InformationCardSection } from '@/lib/common-types/page-builder/sections/InformationCards';
import { ReportSection } from '@/lib/common-types/page-builder/sections/Report';
import { DonateSection } from '@/lib/common-types/page-builder/sections/Donation';
import { TabsSection } from '@/lib/common-types/page-builder/sections/Tabs';

export type PageBuilderSections = Array<
  HeroSection | CarouselSection | NewsSection | FormSection | GallerySection | InformationCardSection | ReportSection | DonateSection | TabsSection
>;
