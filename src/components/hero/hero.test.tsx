import { render } from '@testing-library/react';
import { Hero } from './index';

jest.mock('@/components/carousels', () => ({
  Carousel: jest.fn(() => null),
}));

import { Carousel } from '@/components/carousels';
import { HeroSlideProps } from '@/components/hero/hero-slide';

describe('Hero', () => {
  const mockSlides: HeroSlideProps[] = [
    {
      maintitle: 'Main Title 1',
      subtitle: 'Subtitle 1',
      toptitle: 'Top Title 1',
      image: {
        asset: {
          _type: 'sanity.imageAsset',
          _ref: 'image-1',
        },
        alt: 'Image 1 description',
      },
      ctas: [
        {
          label: 'CTA 1',
          href: '/link1',
          buttonType: 'primary',
        },
      ],
    },
    {
      maintitle: 'Main Title 2',
      subtitle: 'Subtitle 2',
      image: {
        asset: {
          _type: 'sanity.imageAsset',
          _ref: 'image-2',
        },
        alt: 'Image 2 description',
      },
      ctas: [
        {
          label: 'CTA 2',
          href: '/link2',
          buttonType: 'secondary',
        },
      ],
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders hero component with correct props', () => {
    render(<Hero heroSectionSlides={mockSlides} />);

    expect(Carousel).toHaveBeenCalledWith(
      {
        slides: expect.arrayContaining([expect.any(Object), expect.any(Object)]),
        options: {
          visibleSlides: 1,
          showArrows: false,
          showDotButtons: true,
          autoSwitch: true,
          switchEvery: 8000,
        },
      },
      {},
    );
  });

  it('renders nothing when no slides provided', () => {
    render(<Hero heroSectionSlides={[]} />);

    expect(Carousel).toHaveBeenCalledWith(
      {
        slides: [],
        options: expect.any(Object),
      },
      {},
    );
  });
});
