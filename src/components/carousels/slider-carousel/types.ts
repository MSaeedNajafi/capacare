export interface CarouselOptions {
  visibleSlides?: number;
  dotButtonPositionClass?: string;
  showDotButtons?: boolean;
  showArrows?: boolean;
  showArrowsOutsideFrame?: boolean;
  autoSwitch?: boolean;
  switchEvery?: number;
  breakpoints?: {
    [key: string]: {
      slides?: {
        perView?: number;
        spacing?: number;
      };
    };
  };
}
