'use client';

import { Button } from '@/components/common/button';
import { SanityImage } from '@/components/sanity-image';
import { DetailItem } from '@/components/sponsors/detail-item';
import { SponsorSlide } from '@/components/sponsors/types';
import 'keen-slider/keen-slider.min.css';
import { KeenSliderInstance, KeenSliderPlugin, useKeenSlider } from 'keen-slider/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FaAngleLeft, FaAngleRight, FaChevronDown, FaChevronUp } from 'react-icons/fa6';
import './styles.css';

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
  sponsorSlides: SponsorSlide[];
}

export const CircleCarousel = ({ sponsorSlides }: CircleCarouselProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [displayedSlide, setDisplayedSlide] = useState(0); // Slide displayed in details
  const [opacity, setOpacity] = useState(1);
  const [targetSlide, setTargetSlide] = useState<number | null>(null);
  const isAnimatingRef = useRef(false);

  const handleAnimationToggle = useCallback((isStarting: boolean) => {
    if (isAnimatingRef.current !== isStarting) {
      isAnimatingRef.current = isStarting;
    }
  }, []);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true,
      selector: '.carousel__cell',
      renderMode: 'custom',
      mode: 'free-snap',
      slideChanged: (slider: KeenSliderInstance) => {
        const newSlide = slider.track.details.rel;
        setTargetSlide(newSlide);
        handleAnimationToggle(true);
      },
      animationEnded: () => handleAnimationToggle(false),
      animationStarted: () => handleAnimationToggle(true),
    },
    [carouselPlugin],
  );

  const displayedSlideData = sponsorSlides[displayedSlide];

  useEffect(() => {
    if (targetSlide !== null) {
      setOpacity(0);

      const timeoutId = setTimeout(() => {
        setDisplayedSlide(targetSlide);
        setOpacity(1);
        setTargetSlide(null);
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [targetSlide]);

  const handleSlideChange = useCallback(
    (direction: 'next' | 'prev') => {
      instanceRef.current?.[direction]();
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
        isIconOnly
        onClick={() => handleSlideChange(direction)}
        className={`
          h-33
          pointer-events-auto 
          absolute 
          z-20 
          flex 
          w-10 
          cursor-pointer 
          items-center 
          justify-center 
          rounded-full 
          bg-transparent 
          transition 
          hover:bg-transparent 
          focus:bg-transparent 
          active:bg-transparent
          ${positionClasses.mobilePosition}
          ${positionClasses.desktopPosition}
        `}
        aria-label={direction === 'prev' ? 'Previous Slide' : 'Next Slide'}
      >
        {direction === 'prev' ? <FaAngleLeft /> : <FaAngleRight />}
      </Button>
    );
  };

  return (
    <div className="flex flex-col items-center gap-y-3 sm:gap-y-6 xl:flex-row xl:gap-x-28 3xl:-ml-48">
      {/* Carousel Section */}
      <div className="relative flex w-full justify-center 2xl:w-3/4">
        <div className="scene">
          <div className="carousel keen-slider rounded-lg" ref={sliderRef}>
            {sponsorSlides.map((slide, index) => (
              <div key={index} className={`carousel__cell number-slide${index}`}>
                <SanityImage imageAsset={slide.sponsorLogo.image} imageAlt={`${slide.sponsorDescription} logo`} priority={false} />
              </div>
            ))}
          </div>
          {/* Navigation Buttons */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between">
            {renderNavigationButton('prev')}
            {renderNavigationButton('next')}
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div
        className={`mt-8 w-full max-w-md transition-all duration-500 ease-in-out 3xl:-ml-72 ${isExpanded ? '' : 'h-80 md:h-96'}`}
        style={{ opacity }}
      >
        <div className="flex h-full flex-col rounded-lg bg-warning-500 p-8 text-white shadow-lg sm:p-8">
          <div className="flex-grow space-y-4 transition-all duration-500 ease-in-out">
            <DetailItem inline={false} label="Name" value={displayedSlideData.sponsorName} />
            <DetailItem inline={false} label="Location" value={displayedSlideData.sponsorLocation} />
            <div className="hidden md:block">
              <DetailItem inline={false} label="Description" value={displayedSlideData.sponsorDescription} lineClamp={undefined} />
            </div>
            <div className="md:hidden">
              <DetailItem inline={false} label="Description" value={displayedSlideData.sponsorDescription} lineClamp={isExpanded ? undefined : 2} />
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
