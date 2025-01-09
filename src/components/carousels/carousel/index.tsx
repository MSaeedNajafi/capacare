/**
 * Carousel is a wrapper component that adds responsive margin and renders CircleCarousel.
 * Provides margin-top spacing that varies across breakpoints (mt-8 mobile, mt-20 md, -mt-16 lg).
 */

import { CircleCarousel } from '@/components/carousels/circle-carousel';
import { CarouselItem } from '@/components/carousels/carousel/types';

interface CarouselProps {
  carouselItems: CarouselItem[];
}

export const Carousel = ({ carouselItems }: CarouselProps) => {
  return (
    <div className="mt-8 md:mt-20 lg:-mt-16">
      <CircleCarousel carouselItems={carouselItems} />
    </div>
  );
};
