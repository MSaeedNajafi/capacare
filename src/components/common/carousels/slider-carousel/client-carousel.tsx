'use client';

import { useState, useEffect, ReactElement } from 'react';
import { KeenSliderInstance, useKeenSlider } from 'keen-slider/react';
import { Arrow, ArrowType } from '../arrow-button';
import { DotButtons } from '../dot-buttons';
import { ServerCarousel } from '@/components/common/carousels/slider-carousel/server-carousel';
import { CarouselOptions } from '@/components/common/carousels/slider-carousel/types';
import classNames from 'classnames';

interface CarouselClientProps {
  slides: ReactElement[];
  options?: CarouselOptions;
}

const autoSlideSwitch = (slider: KeenSliderInstance, changeEvery: number = 1000) => {
  let timeout: NodeJS.Timeout;

  function clearNextTimeout() {
    clearTimeout(timeout);
  }
  function nextTimeout() {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      slider.next();
    }, changeEvery);
  }

  slider.on('dragStarted', clearNextTimeout);
  slider.on('animationEnded', nextTimeout);
  slider.on('updated', nextTimeout);
};

export const ClientCarousel = ({
  slides,
  options = { showDotButtons: true, showArrows: true, showArrowsOutsideFrame: false, autoSwitch: true },
}: CarouselClientProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [carouselLoaded, setCarouselLoaded] = useState(false);

  useEffect(() => setMounted(true), []);

  /**
   * Feature complete carousel is loaded after component has mounted
   */
  const [sliderRef, instanceRef] = useKeenSlider(
    {
      initial: 0,
      loop: true,
      renderMode: 'performance',
      slides: { perView: options?.visibleSlides ?? 1, spacing: 10 },
      breakpoints: options?.breakpoints,
      slideChanged(slider) {
        setCurrentSlide(slider.track.details.rel);
      },
      created() {
        setCarouselLoaded(true);
      },
    },
    [
      (slider) => {
        if (!options.autoSwitch) return;
        autoSlideSwitch(slider, options.switchEvery);
      },
    ],
  );

  /**
   * Initial render on client side must match the content rendered on server.
   * To archive this we render initial slider component
   */
  if (!mounted) {
    return <ServerCarousel slides={slides}></ServerCarousel>;
  }

  return (
    <div className={classNames('relative h-full w-full', { 'px-14': options?.showArrowsOutsideFrame })}>
      <div ref={sliderRef} className="keen-slider">
        {slides.map((slide, index) => (
          <div className="keen-slider__slide" key={index}>
            {slide}
          </div>
        ))}
      </div>

      {carouselLoaded && options.showArrows && (
        <>
          <Arrow
            arrowType={ArrowType.left}
            arrowDark={options?.showArrowsOutsideFrame}
            onClick={(e) => {
              e.stopPropagation();
              instanceRef.current?.prev();
            }}
            disabled={currentSlide === 0}
          />
          <Arrow
            arrowType={ArrowType.right}
            arrowDark={options?.showArrowsOutsideFrame}
            onClick={(e) => {
              e.stopPropagation();
              instanceRef.current?.next();
            }}
            disabled={currentSlide === slides.length - 1}
          />
        </>
      )}

      {carouselLoaded && options?.showDotButtons && (
        <DotButtons
          currentSlide={currentSlide}
          totalSlides={slides.length}
          onDotClick={(idx: number) => instanceRef.current?.moveToIdx(idx)}
          position={options.dotButtonPositionClass}
        />
      )}
    </div>
  );
};
