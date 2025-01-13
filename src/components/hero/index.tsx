/**
 * Hero Component - A responsive hero section featuring an auto-sliding carousel
 * Features:
 * - Server-side rendering compatible
 * - Auto-sliding carousel with configurable timing
 * - Dot navigation indicators
 * - Single slide view
 * - Content-agnostic slide rendering
 * - Configurable carousel behavior
 *
 * @prop heroSectionSlides - Array of HeroSlideProps for slide content
 */
import { HeroSlide, HeroSlideProps } from '@/components/hero/hero-slide';
import { Carousel } from 'src/components/carousels';
import { CarouselOptions } from '@/components/carousels/slider-carousel/types';

export interface HeroData {
  heroSectionSlides: HeroSlideProps[];
}

export const Hero = ({ heroSectionSlides }: HeroData) => {
  const heroSlides = heroSectionSlides.map((content, index) => <HeroSlide key={index} {...content} />);

  const carouselOptions: CarouselOptions = {
    visibleSlides: 1,
    showArrows: false,
    showDotButtons: true,
    autoSwitch: true,
    switchEvery: 8000,
  };

  return <Carousel slides={heroSlides} options={carouselOptions} />;
};
