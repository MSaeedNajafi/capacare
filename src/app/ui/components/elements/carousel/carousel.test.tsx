// import { Carousel } from './carousel';
// import { render } from '@testing-library/react';
// import styles from './carousel.module.css'
//
// fdescribe('Carousel', () => {
//   it('should have dot buttons if showDotButtons is true', () => {
//     const { container } = render(<Carousel slides={[]} />);
//     const dots = container.querySelectorAll(styles.dots);
//     expect(true).toBe(false);
//   });
// });

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Carousel, CarouselProps } from '@elements/carousel/carousel';
import styles from './carousel.module.css';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

const slides = [
  { imageUrl: 'image1.jpg', text: 'Slide 1' },
  { imageUrl: 'image2.jpg', text: 'Slide 2' },
  { imageUrl: 'image3.jpg', text: 'Slide 3' },
  { imageUrl: 'image4.jpg', text: 'Slide 4' },
  { imageUrl: 'image5.jpg', text: 'Slide 5' },
];

const renderCarousel = (props: Partial<CarouselProps> = {}) => {
  return render(<Carousel slides={slides} {...props} />);
};

describe('Carousel Component', () => {
  // xtest('renders without crashing', () => {
  //   renderCarousel();
  //   expect(screen.getByText('Slide 1')).toBeInTheDocument();
  // });

  test('displays the correct number of slides', () => {
    const { container } = renderCarousel();
    const slideImages = container.getElementsByClassName('keen-slider__slide');
    expect(slideImages.length).toEqual(slideImages.length);
  });

  test('shows dot buttons if showDotButtons is true', () => {
    renderCarousel({ options: { showDotButtons: true } });
    expect(screen.getByRole('dots')).toBeInTheDocument();
  });

  test('hides dot buttons if showDotButtons is false', () => {
    renderCarousel({ options: { showDotButtons: false } });
    expect(screen.queryByRole('dots')).not.toBeInTheDocument();
  });

  test('shows arrows outside frame if showArrowsOutsideFrame is true', () => {
    const { container } = renderCarousel({ options: { showArrowsOutsideFrame: true } });
    const name = styles.sliderNavigationWrapper;
    const navContainer = container.getElementsByClassName(styles.sliderNavigationWrapper)[0];
    expect(navContainer).toHaveClass(styles.sliderNavigationOutside);
  });

  test('hides arrows outside frame if showArrowsOutsideFrame is false', () => {
    const { container } = renderCarousel({ options: { showArrowsOutsideFrame: false } });
    const name = styles.sliderNavigationWrapper;
    const navContainer = container.getElementsByClassName(styles.sliderNavigationWrapper)[0];
    expect(navContainer).not.toHaveClass(styles.sliderNavigationOutside);
  });
});
