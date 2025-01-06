import { render, screen, act } from '@testing-library/react';
import { ClientCarousel } from './client-carousel';
import React from 'react';

// Mock keen-slider
jest.mock('keen-slider/react', () => ({
  useKeenSlider: () => [jest.fn(), { current: { prev: jest.fn(), next: jest.fn(), moveToIdx: jest.fn() } }],
}));

describe('ClientCarousel', () => {
  const mockSlides = [<div key="1">Slide 1</div>, <div key="2">Slide 2</div>, <div key="3">Slide 3</div>];

  const defaultProps = {
    slides: mockSlides,
    options: {
      showDotButtons: true,
      showArrows: true,
      showArrowsOutsideFrame: false,
      autoSwitch: false,
    },
  };

  beforeEach(() => {
    // Mock window resize
    global.ResizeObserver = jest.fn().mockImplementation(() => ({
      observe: jest.fn(),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));
  });

  test('renders ServerCarousel on initial render', () => {
    render(<ClientCarousel {...defaultProps} />);
    expect(screen.queryByText('Slide 1')).toBeInTheDocument();
  });

  test('renders client carousel after mount', async () => {
    await act(async () => {
      render(<ClientCarousel {...defaultProps} />);
    });

    // Wait for carousel to be fully loaded
    const carouselContainer = screen.getByTestId('carousel-container');
    expect(carouselContainer).toBeInTheDocument();

    // Check if slides are rendered
    const slides = screen.getAllByRole('article');
    expect(slides).toHaveLength(3);

    // Since navigation elements are conditional on carouselLoaded state,
    // we need to manually set this state for testing
    const setCarouselLoaded = jest.fn();
    jest.spyOn(React, 'useState').mockImplementation(() => [true, setCarouselLoaded]);

    // Re-render with mocked state
    await act(async () => {
      render(<ClientCarousel {...defaultProps} />);
    });

    // Now check for navigation elements
    const dots = screen.getAllByRole('button');
    expect(dots).toHaveLength(5); // 3 dots + 2 arrows
  });

  test('shows/hides navigation elements based on options', async () => {
    await act(async () => {
      render(
        <ClientCarousel
          slides={mockSlides}
          options={{
            ...defaultProps.options,
            showDotButtons: false,
            showArrows: false,
          }}
        />,
      );
    });

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Left Arrow')).not.toBeInTheDocument();
  });

  test('applies outside frame class when showArrowsOutsideFrame is true', async () => {
    await act(async () => {
      render(
        <ClientCarousel
          slides={mockSlides}
          options={{
            ...defaultProps.options,
            showArrowsOutsideFrame: true,
          }}
        />,
      );
    });

    expect(screen.getByTestId('carousel-container')).toHaveClass('px-14');
  });

  test('renders correct number of slides', async () => {
    await act(async () => {
      render(<ClientCarousel {...defaultProps} />);
    });

    const slides = screen.getAllByRole('article'); // Changed from data-testid
    expect(slides).toHaveLength(3);
  });
});
