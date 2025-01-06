/**
 * DotButtons Component - Navigation dots for carousel/slider pagination.
 * Features:
 * - Indicates current slide position
 * - Clickable dots for direct slide navigation
 * - Customizable position
 * - Screen reader accessibility
 * - Animated state transitions
 *
 * @prop currentSlide - Index of active slide
 * @prop totalSlides - Total number of slides
 * @prop onDotClick - Callback when dot is clicked
 * @prop position - Optional CSS position class (default: 'bottom-4')
 */

import classNames from 'classnames';

interface DotButtonsProps {
  currentSlide: number;
  totalSlides: number;
  onDotClick: (idx: number) => void;
  position?: string;
}

export const DotButtons = ({ currentSlide, totalSlides, onDotClick, position = 'bottom-4' }: DotButtonsProps) => {
  return (
    <div role="navigation" aria-label="Carousel navigation" className={classNames('absolute left-0 right-0 z-10 mb-8 flex justify-center', position)}>
      {[...Array(totalSlides).keys()].map((index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={currentSlide === index ? 'true' : 'false'}
          className={classNames(
            'mx-1.5 h-2.5 w-2.5 rounded-full p-1.5 transition-colors duration-300',
            currentSlide === index ? 'bg-primary-500' : 'bg-white bg-opacity-50',
          )}
        />
      ))}
    </div>
  );
};
