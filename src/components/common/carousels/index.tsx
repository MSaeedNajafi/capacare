import { ReactElement } from 'react';
import 'keen-slider/keen-slider.min.css';
import { ClientCarousel } from './slider-carousel/client-carousel';
import { ServerCarousel } from '@/components/common/carousels/slider-carousel/server-carousel';
import { CarouselOptions } from '@/components/common/carousels/slider-carousel/types';

export interface CarouselProps {
  slides: ReactElement[];
  options?: CarouselOptions;
  delay?: number;
  ssrEnabled?: boolean;
}

export const Carousel = ({ slides, options, ssrEnabled = true }: CarouselProps) => {
  const isClient = typeof window === 'undefined';
  /**
   * Render only the first slide on server side
   */
  if (ssrEnabled && !isClient) {
    return <ServerCarousel slides={slides} />;
  }

  /**
   * On client side render the whole Carousel component
   */
  return <ClientCarousel slides={slides} options={options} />;
};
