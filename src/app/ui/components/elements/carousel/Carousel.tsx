'use client';

import React, { useState } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { KeenSliderOptions, SliderOptions } from 'keen-slider';

export const Carousel = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [loaded, setLoaded] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const setButtons = (slidesLength: number, slidesPerView: number) => {
    setButtonsVisible(slidesPerView < slidesLength);
  };
  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    slides: { perView: 3, spacing: 50 },
    breakpoints: {
      '(min-width: 400px)': {
        slides: { perView: 2, spacing: 5 },
      },
      '(min-width: 800px)': {
        slides: { perView: 3, spacing: 5 },
      },
      '(min-width: 1100px)': {
        slides: { perView: 4, spacing: 5 },
      },
    },
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created(x) {
      setLoaded(true);
      // @ts-ignore
      setButtons(x.slides.length, x.options.slides.perView);
    },
    updated(x) {
      // @ts-ignore
      setButtons(x.slides.length, x.options.slides.perView);
    },
  });

  return (
    <>
      <span>Buttons visible: {buttonsVisible ? 'true' : 'false'}</span>
      <span>Current Slide: {currentSlide}</span>
      <div className="navigation-wrapper">
        <div ref={sliderRef} className="keen-slider">
          <div className="keen-slider__slide number-slide1">1</div>
          <div className="keen-slider__slide number-slide2">2</div>
          <div className="keen-slider__slide number-slide3">3</div>
          <div className="keen-slider__slide number-slide4">4</div>
          {/*<div className="keen-slider__slide number-slide5">5</div>*/}
          {/*<div className="keen-slider__slide number-slide6">6</div>*/}
        </div>
        {loaded && instanceRef.current && (
          <>
            {buttonsVisible ? (
              <div>
                <Arrow left onClick={(e: any) => e.stopPropagation() || instanceRef.current?.prev()} disabled={currentSlide === 0} />
              </div>
            ) : (
              <></>
            )}
            {buttonsVisible ? (
              <Arrow
                onClick={(e: any) => e.stopPropagation() || instanceRef.current?.next()}
                disabled={currentSlide === instanceRef.current.track.details.slides.length - 1}
              />
            ) : (
              <></>
            )}
          </>
        )}
      </div>
      {loaded && instanceRef.current && buttonsVisible && (
        <div className="dots">
          {[...Array(instanceRef.current.track.details.slides.length).keys()].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  debugger;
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

function Arrow(props: { disabled: boolean; left?: boolean; onClick: (e: any) => void }) {
  const disabled = props.disabled ? ' arrow--disabled' : '';
  return (
    <svg
      onClick={props.onClick}
      className={`arrow ${props.left ? 'arrow--left' : 'arrow--right'} ${disabled}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.left && <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />}
      {!props.left && <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />}
    </svg>
  );
}
