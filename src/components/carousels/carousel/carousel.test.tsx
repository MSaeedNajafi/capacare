import { render } from '@testing-library/react';
import { Carousel } from './index';
import { CircleCarousel } from '@/components/carousels/circle-carousel';
import { CarouselItem } from '@/components/carousels/carousel/types';
import '@testing-library/jest-dom';

jest.mock('@/components/carousels/circle-carousel', () => ({
  CircleCarousel: jest.fn(() => <div data-testid="circle-carousel" />),
}));

describe('Carousel', () => {
  const mockItems: CarouselItem[] = [
    {
      name: 'Test Project 1',
      location: 'New York',
      description: 'Test description 1',
      url: 'https://test1.com',
      image: {
        // @ts-ignore
        _type: 'image',
        asset: {
          _ref: 'image-123',
          _type: 'reference',
        },
      },
    },
    {
      name: 'Test Project 2',
      location: 'London',
      description: 'Test description 2',
      url: 'https://test2.com',
      image: {
        // @ts-ignore
        _type: 'image',
        asset: {
          _ref: 'image-456',
          _type: 'reference',
        },
      },
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with correct responsive margins', () => {
    const { container } = render(<Carousel carouselItems={mockItems} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass('mt-8', 'md:mt-20', 'lg:-mt-16');
  });

  it('passes carouselItems to CircleCarousel', () => {
    render(<Carousel carouselItems={mockItems} />);
    expect(CircleCarousel).toHaveBeenCalledWith({ carouselItems: mockItems }, expect.any(Object));
  });

  it('renders CircleCarousel component', () => {
    const { getByTestId } = render(<Carousel carouselItems={mockItems} />);
    expect(getByTestId('circle-carousel')).toBeInTheDocument();
  });
});
