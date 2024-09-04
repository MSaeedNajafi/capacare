'use client';

import React, { ReactNode, useState } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';

type DisplayCallback = (text: string) => void;

enum ArrowType {
  left = 'left',
  right = 'right',
  up = 'up',
  down = 'down',
}

interface CarouselSlide {
  imageUrl: string;
  text?: string;
  displayCallback?: DisplayCallback;
}

interface CarouselOptions {
  visibleSlides?: number;
  showDotButtons?: boolean;
  showButtonsOutsideFrame?: boolean;
  imageCss?: string;
}

interface CarouselProps {
  slides: Array<CarouselSlide>;
  options?: CarouselOptions;
}

export const Carousel = ({ slides = [], options = { showDotButtons: true, showButtonsOutsideFrame: false } }: CarouselProps) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [loaded, setLoaded] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const setButtons = (slidesLength: number, slidesPerView: number) => {
    setButtonsVisible(slidesPerView < slidesLength);
  };
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    vertical: false,
    slides: { perView: options?.visibleSlides ?? 1, spacing: 20 },
    breakpoints: {
      '(min-width: 600px)': {
        vertical: false,
        slides: { perView: options?.visibleSlides ?? 1, spacing: 20 },
      },
      '(min-width: 768px)': {
        vertical: false,
        slides: { perView: options?.visibleSlides ?? 2, spacing: 20 },
      },
      '(min-width: 992px)': {
        vertical: false,
        slides: { perView: options?.visibleSlides ?? 3, spacing: 20 },
      },
      '(min-width: 1200px)': {
        vertical: false,
        slides: { perView: options?.visibleSlides ?? 5, spacing: 20 },
      },
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created(args: any) {
      setLoaded(true);
      setButtons(args.slides.length, args.options.slides.perView);
    },
    updated(args: any) {
      setButtons(args.slides.length, args.options.slides.perView);
    },
  });

  function handleHover(index: number) {
    const text = slides[index].text;
    const handler = slides[index].displayCallback;
    if (handler && text) {
      handler(text);
    }
  }

  function handleHoverEnd(index: number) {
    const handler = slides[index].displayCallback;
    if (handler) {
      handler('');
    }
  }

  return (
    <>
      <div className={`navigation-wrapper ${options?.showButtonsOutsideFrame ? 'navigation-outside' : ''}`}>
        <div ref={sliderRef} className="keen-slider">
          {slides.map((slide, index) => (
            <div className="keen-slider__slide" key={index}>
              <img
                alt="slide-image"
                className={`slide-image ${options?.imageCss}`}
                src={slide.imageUrl}
                onMouseOver={() => handleHover(index)}
                onMouseOut={() => handleHoverEnd(index)}
              />
            </div>
          ))}
        </div>
        {loaded && instanceRef.current && (
          <>
            {buttonsVisible && !instanceRef.current.options.vertical ? (
              <div>
                <Arrow
                  arrowType={ArrowType.left}
                  arrowDark={options?.showButtonsOutsideFrame}
                  onClick={(e: any) => e.stopPropagation() || instanceRef.current?.prev()}
                  disabled={currentSlide === 0}
                />
                <Arrow
                  arrowType={ArrowType.right}
                  arrowDark={options?.showButtonsOutsideFrame}
                  onClick={(e: any) => e.stopPropagation() || instanceRef.current?.next()}
                  disabled={currentSlide === instanceRef.current.track.details.slides.length - 1}
                />
              </div>
            ) : (
              <></>
            )}
          </>
        )}
      </div>
      {loaded && instanceRef.current && buttonsVisible && options?.showDotButtons && (
        <div className="dots">
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  instanceRef.current?.moveToIdx(idx);
                }}
                className={'dot' + (currentSlide === idx ? ' active' : '')}
              ></button>
            );
          })}
        </div>
      )}
    </>
  );
};

function Arrow(props: { disabled: boolean; arrowType: ArrowType; arrowDark?: boolean; onClick: (e: any) => void }) {
  const disabled = props.disabled ? ' arrow--disabled' : '';
  const arrowDark = props.arrowDark ? ' arrow-dark' : '';
  const arrowPath = 'M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z';
  return (
    <svg
      onClick={props.onClick}
      className={`arrow arrow--${props.arrowType.valueOf()} ${disabled} ${arrowDark}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.arrowType == ArrowType.left && <path d={arrowPath} />}
      {props.arrowType == ArrowType.right && <path d={arrowPath} transform="rotate(180 12 12)" />}
      {props.arrowType == ArrowType.up && <path d={arrowPath} transform="rotate(90 12 12)" />}
      {props.arrowType == ArrowType.down && <path d={arrowPath} transform="rotate(-90 12 12)" />}
    </svg>
  );
}
