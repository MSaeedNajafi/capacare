import { CircleCarousel } from '@/components/carousel/circle-carousel';
import { CarouselItem } from '@/components/carousel/types';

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
