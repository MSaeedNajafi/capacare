interface SliderProps {
  slides: React.ReactNode[];
}

/**
 * Server initially returns only a simple single slide element without complex slider logic
 * This is to improve performance and SEO
 */
export const ServerCarousel = ({ slides }: SliderProps) => {
  return (
    <div className="keen-slider">
      <div className="keen-slider__slide">{slides[0]}</div>
    </div>
  );
};
