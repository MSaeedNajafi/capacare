import { render, screen } from '@testing-library/react';
import { CircleCarousel } from './index';
import '@testing-library/jest-dom';
import { CarouselItem } from '@/components/carousels/carousel/types';

jest.mock('keen-slider/react', () => ({
  useKeenSlider: () => [
    (ref: any) => ref,
    {
      current: {
        next: jest.fn(),
        prev: jest.fn(),
      },
    },
  ],
}));

const mockCarouselItems = [
  {
    name: 'Item 1',
    location: 'Location 1',
    description: 'Description 1',
    url: 'https://example.com/1',
    image: { asset: { _ref: 'image-1' } },
  },
  {
    name: 'Item 2',
    location: 'Location 2',
    description: 'Description 2',
    url: 'https://example.com/2',
    image: { asset: { _ref: 'image-2' } },
  },
] as CarouselItem[];

describe('CircleCarousel', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders carousel with initial items', () => {
    render(<CircleCarousel carouselItems={mockCarouselItems} />);
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Location 1')).toBeInTheDocument();
    const descriptions = screen.queryAllByText('Description 1');
    expect(descriptions).toHaveLength(2);
  });

  it('renders hider divs only when exactly 5 slides', () => {
    const { container, rerender } = render(<CircleCarousel carouselItems={mockCarouselItems} />);
    expect(container.querySelector('.bg-default-500')).not.toBeInTheDocument();

    const fiveItems = Array(5).fill(mockCarouselItems[0]);
    rerender(<CircleCarousel carouselItems={fiveItems} />);
    expect(container.querySelectorAll('.bg-default-500')).toHaveLength(2);
  });
});

jest.mock('@/components/sanity-image', () => ({
  SanityImage: ({ imageAlt }: { imageAlt: string }) => <img alt={imageAlt} />,
}));
