'use client';

import React, { useState } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import styles from './carousel.module.scss';
import classNames from 'classnames';

type DisplayCallback = (text: string) => void;

enum ArrowType {
  left = 'Left',
  right = 'Right',
  up = 'Up',
  down = 'Down',
}

interface CarouselSlide {
  imageUrl: string;
  text?: string;
  displayCallback?: DisplayCallback;
}

export interface CarouselOptions {
  visibleSlides?: number;
  showDotButtons?: boolean;
  showArrowsOutsideFrame?: boolean;
  imageCss?: string;
}

export interface CarouselProps {
  slides: Array<CarouselSlide>;
  options?: CarouselOptions;
}

export const Carousel = ({ slides = [], options = { showDotButtons: true, showArrowsOutsideFrame: false } }: CarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const setButtons = (slidesLength: number, slidesPerView: number) => {
    setButtonsVisible(slidesPerView < slidesLength);
  };
  if (options?.visibleSlides && options.visibleSlides === 0) {
    options.visibleSlides = undefined;
  }
  const visibleSlides = !!options?.visibleSlides ? options?.visibleSlides : undefined;
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    vertical: false,
    slides: { perView: visibleSlides ?? 1, spacing: 20 },
    breakpoints: {
      '(min-width: 600px)': {
        vertical: false,
        slides: { perView: visibleSlides ?? 1, spacing: 20 },
      },
      '(min-width: 768px)': {
        vertical: false,
        slides: { perView: visibleSlides ?? 2, spacing: 20 },
      },
      '(min-width: 992px)': {
        vertical: false,
        slides: { perView: visibleSlides ?? 3, spacing: 20 },
      },
      '(min-width: 1200px)': {
        vertical: false,
        slides: { perView: visibleSlides ?? 4, spacing: 20 },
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

  function handleClick(index: number) {
    const text = slides[index].text;
    const handler = slides[index].displayCallback;
    if (handler && text) {
      handler(text); // Trigger the displayCallback with the image text
    }
  }

  return (
    <>
      <div className={classNames(styles.sliderNavigationWrapper, { [styles.sliderNavigationOutside]: options?.showArrowsOutsideFrame })}>
        <div ref={sliderRef} className="keen-slider">
          {slides.map((slide, index) => (
            <div className="keen-slider__slide" key={index}>
              <img
                alt="slide-image"
                className={`${styles.slideImage} ${options?.imageCss}`}
                src={slide.imageUrl}
                onMouseOver={() => handleHover(index)}
                onMouseOut={() => handleHoverEnd(index)}
                // onClick={() => handleClick(index)}
              />
            </div>
          ))}
        </div>
        {loaded && instanceRef.current && (
          <>
            {buttonsVisible && !instanceRef.current.options.vertical && (
              <div>
                <Arrow
                  arrowType={ArrowType.left}
                  arrowDark={options?.showArrowsOutsideFrame}
                  onClick={(e: any) => e.stopPropagation() || instanceRef.current?.prev()}
                  disabled={currentSlide === 0}
                />
                <Arrow
                  arrowType={ArrowType.right}
                  arrowDark={options?.showArrowsOutsideFrame}
                  onClick={(e: any) => e.stopPropagation() || instanceRef.current?.next()}
                  disabled={currentSlide === instanceRef.current.track.details.slides.length - 1}
                />
              </div>
            )}
          </>
        )}
      </div>
      {loaded && instanceRef.current && buttonsVisible && options?.showDotButtons && (
        <div role="dots" className={styles.dots}>
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  instanceRef.current?.moveToIdx(idx);
                }}
                className={classNames(styles.dot, { [styles.dotActive]: currentSlide === idx })}
              ></button>
            );
          })}
        </div>
      )}
    </>
  );
};

function Arrow(props: { disabled: boolean; arrowType: ArrowType; arrowDark?: boolean; onClick: (e: React.MouseEvent<HTMLOrSVGElement>) => void }) {
  const arrowPath = 'M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z';
  const disabled = props.disabled ? styles.arrowDisabled : '';
  const arrowDark = props.arrowDark ? styles.arrowDark : '';
  const arrowTypeName = `arrow${props.arrowType.valueOf()}`;
  return (
    <svg
      role="img"
      onClick={props.onClick}
      className={`${styles.arrow} ${styles[arrowTypeName]} ${disabled} ${arrowDark}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <title>{props.arrowType}Arrow</title>
      {props.arrowType == ArrowType.left && <path d={arrowPath} />}
      {props.arrowType == ArrowType.right && <path d={arrowPath} transform="rotate(180 12 12)" />}
      {props.arrowType == ArrowType.up && <path d={arrowPath} transform="rotate(90 12 12)" />}
      {props.arrowType == ArrowType.down && <path d={arrowPath} transform="rotate(-90 12 12)" />}
    </svg>
  );
}
