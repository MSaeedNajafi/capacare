/**
 * CircleCarousel is a 3D rotating carousel component that displays items in a circular formation.
 * Features:
 * - 3D rotation effect using CSS transforms
 * - Responsive design for mobile and desktop
 * - Navigation controls for prev/next slides
 * - Detailed view panel for current slide
 * - Expandable description on mobile
 * - Blur effect for non-active slides
 * - Uses keen-slider for smooth animations and touch interactions
 */

'use client';

import { Button } from '@/components/common/button';
import { SanityImage } from '@/components/sanity-image';
import { DetailItem } from '@/components/carousels/carousel/detail-item';
import { CarouselItem } from '@/components/carousels/carousel/types';
import 'keen-slider/keen-slider.min.css';
import { KeenSliderInstance, KeenSliderPlugin, useKeenSlider } from 'keen-slider/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaAngleLeft, FaAngleRight, FaChevronDown, FaChevronUp } from 'react-icons/fa6';
import './styles.css';
import { CustomButtonColor } from '@/components/common/button/enums';

const ROTATION_ANGLE = 360;
const Z_TRANSLATION = 300;

const carouselPlugin: KeenSliderPlugin = (slider) => {
  const rotate = () => {
    const deg = ROTATION_ANGLE * slider.track.details.progress;
    slider.container.style.transform = `translateZ(-${Z_TRANSLATION}px) rotateY(${-deg}deg)`;
  };

  slider.on('created', () => {
    const deg = ROTATION_ANGLE / slider.slides.length;
    slider.slides.forEach((element, idx) => {
      element.style.transform = `rotateY(${deg * idx}deg) translateZ(${Z_TRANSLATION}px)`;
    });
    rotate();
  });

  slider.on('detailsChanged', rotate);
};

interface CircleCarouselProps {
  carouselItems: CarouselItem[];
}

export const CircleCarousel = ({ carouselItems }: CircleCarouselProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [blurredSlides, setBlurredSlides] = useState<Set<number>>(new Set());
  const [isDetailsVisible, setIsDetailsVisible] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
      selector: '.carousel__cell',
      renderMode: 'custom',
      mode: 'free-snap',
      slideChanged: (slider: KeenSliderInstance) => {
        const newSlide = slider.track.details.rel;
        handleSlideChange(newSlide);
      },
    },
    [carouselPlugin],
  );

  const handleSlideChange = useCallback(
    (newSlide: number) => {
      setIsDetailsVisible(false);

      setBlurredSlides(() => {
        const newBlurred = new Set<number>();
        carouselItems.forEach((_, index) => {
          if (index !== newSlide) newBlurred.add(index);
        });
        return newBlurred;
      });

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setCurrentSlide(newSlide);
        setIsDetailsVisible(true);
        timeoutRef.current = null;
      }, 500);
    },
    [carouselItems],
  );

  const displayedSlideData = carouselItems[currentSlide];

  const handleNavigation = useCallback(
    (direction: 'next' | 'prev') => {
      if (direction === 'next') {
        instanceRef.current?.next();
      } else {
        instanceRef.current?.prev();
      }
    },
    [instanceRef],
  );

  const renderNavigationButton = (direction: 'next' | 'prev') => {
    const positionClasses =
      direction === 'prev'
        ? {
            // Mobile Positions
            mobilePosition: '-left-10 -bottom-8',
            // Desktop Positions
            desktopPosition: 'md:-left-10 md:-bottom-8',
          }
        : {
            // Mobile Positions
            mobilePosition: '-right-10 -bottom-8',
            // Desktop Positions
            desktopPosition: 'md:-right-10 md:-bottom-8',
          };

    return (
      <Button
        iconSize="sm"
        radius="full"
        size="xs"
        color={CustomButtonColor.Success}
        onClick={() => handleNavigation(direction)}
        className={`
          pointer-events-auto 
          absolute 
          z-20 
          flex 
          justify-center 
          transition 
          ${positionClasses.mobilePosition}
          ${positionClasses.desktopPosition}
        `}
        aria-label={direction === 'prev' ? 'Previous Slide' : 'Next Slide'}
      >
        {direction === 'prev' ? <FaAngleLeft /> : <FaAngleRight />}
      </Button>
    );
  };

  useEffect(() => {
    const initialBlurred = new Set<number>();
    carouselItems.forEach((_, index) => {
      if (index !== currentSlide) initialBlurred.add(index);
    });
    setBlurredSlides(initialBlurred);
  }, [carouselItems, currentSlide]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const renderHiderDiv = (position: 'left' | 'right') => {
    /**
     * Return nothing if slides length is not 5.
     * This is because 5 slides causes issues with the quality of sideways image.
     */
    if (carouselItems.length !== 5) return null;

    const isLeft = position === 'left';
    return <div className={`absolute ${isLeft ? '-left-6' : '-right-6'} -top-10 bottom-0 z-10 hidden h-[130%] w-20 bg-default-500 xl:block`} />;
  };

  return (
    <div className="flex flex-col items-center gap-y-3 sm:gap-y-6 lg:flex-row xl:gap-x-28 3xl:gap-x-96">
      {/* Carousel Section */}
      <div className="relative flex w-full justify-center">
        {/* Hide previous and next slide on desktop when 5 slides displayed */}
        {renderHiderDiv('left')}
        {renderHiderDiv('right')}
        <div className="scene w-full">
          <div className="carousel keen-slider" ref={sliderRef}>
            {carouselItems.map((slide, index) => (
              <div key={index} className={`carousel__cell number-slide${index} ${blurredSlides.has(index) ? 'blur-slide' : ''}`}>
                <SanityImage imageAsset={slide.image.asset} imageAlt={`${slide.description} logo`} priority={false} />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between">
            {renderNavigationButton('prev')}
            {renderNavigationButton('next')}
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div
        className={`mt-10 w-full max-w-md transition-all duration-300 ease-in-out 3xl:-ml-72
        ${isDetailsVisible ? 'opacity-100' : 'opacity-0'}
        ${isExpanded ? 'max-h-full' : 'max-h-96 md:h-96'}
      `}
      >
        <div className="flex h-full flex-col rounded-large bg-warning-500 p-8 pb-4 text-white shadow-md transition-all duration-300 md:pb-8">
          <div className="flex-grow space-y-4 transition-all duration-300 ease-in-out">
            <DetailItem inline={false} label="Name" value={displayedSlideData.name} />
            <DetailItem inline={false} label="Location" value={displayedSlideData.location} />
            <div className="hidden md:block">
              <DetailItem inline={false} label="Description" value={displayedSlideData.description} lineClamp={undefined} />
            </div>
            <div className="md:hidden">
              <DetailItem inline={false} label="Description" value={displayedSlideData.description} lineClamp={isExpanded ? undefined : 2} />
            </div>
          </div>
          <button
            onClick={toggleExpand}
            className="mt-4 flex items-center justify-center text-white hover:text-gray-200 focus:outline-none md:hidden"
            aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
          >
            {isExpanded ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
};
