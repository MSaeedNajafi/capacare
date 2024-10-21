import { HeroSlide, HeroSlideProps } from '@/components/hero/hero-slide';
import { Carousel } from 'src/components/common/carousels';
import { CarouselOptions } from '@/components/common/carousels/slider-carousel/types';

interface HeroData {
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
