import { render, screen } from '@testing-library/react';
import { SanityImage } from './index';
import { useNextSanityImage } from 'next-sanity-image';
import { frontendClient } from '@/lib/sanity/frontend-client';
import { SanityImageType } from '@/lib/common-types/image';

// Mock the next-sanity-image hook
jest.mock('next-sanity-image', () => ({
  useNextSanityImage: jest.fn(),
}));

// Mock the frontend client
jest.mock('@/lib/sanity/frontend-client', () => ({
  frontendClient: {},
}));

describe('SanityImage', () => {
  const mockImageProps = {
    src: 'https://example.com/test-image.jpg',
    width: 800,
    height: 600,
    loader: jest.fn(),
  };

  const mockImageAsset: SanityImageType = {
    _ref: 'image-123',
    _type: 'image',
  };

  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
    (useNextSanityImage as jest.Mock).mockReturnValue(mockImageProps);
  });

  test('renders with default props', () => {
    render(<SanityImage imageAsset={mockImageAsset} imageAlt="Test image" />);

    const img = screen.getByAltText('Test image') as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain('test-image.jpg');
    expect(img.style.width).toBe('auto');
    expect(img.style.height).toBe('auto');
  });

  test('handles fill prop correctly', () => {
    render(<SanityImage imageAsset={mockImageAsset} imageAlt="Test image" fill={true} />);

    const img = screen.getByAltText('Test image');
    expect(img).toHaveStyle({ width: '100%', height: '100%' });
  });

  test('applies custom dimensions', () => {
    render(<SanityImage imageAsset={mockImageAsset} imageAlt="Test image" width="500px" height="300px" />);

    const img = screen.getByAltText('Test image');
    expect(img).toHaveStyle({ width: '500px', height: '300px' });
  });

  test('handles missing imageProps gracefully', () => {
    (useNextSanityImage as jest.Mock).mockReturnValue(null);

    const { container } = render(<SanityImage imageAsset={mockImageAsset} imageAlt="Test image" />);

    expect(container).toBeEmptyDOMElement();
  });

  test('passes through additional props', () => {
    render(
      <SanityImage
        imageAsset={mockImageAsset}
        imageAlt="Test image"
        priority={true}
        quality={75}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="custom-image"
      />,
    );

    const img = screen.getByAltText('Test image');
    expect(img).toHaveAttribute('sizes', '(max-width: 768px) 100vw, 50vw');
    expect(img).toHaveClass('custom-image');
  });

  test('calls useNextSanityImage with correct parameters', () => {
    render(<SanityImage imageAsset={mockImageAsset} imageAlt="Test image" />);

    expect(useNextSanityImage).toHaveBeenCalledWith(frontendClient, mockImageAsset);
  });
});
