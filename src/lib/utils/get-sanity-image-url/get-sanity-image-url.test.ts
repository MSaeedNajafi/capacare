import { getUrlForSanityImage } from './get-sanity-image-url';
import { SanityImageType } from '@/lib/common-types/image';

// Mock the client and imageUrlBuilder
jest.mock('@sanity/image-url', () => {
  return jest.fn(() => ({
    image: jest.fn().mockReturnThis(),
    url: jest.fn().mockReturnValue('https://cdn.sanity.io/images/projectId/dataset/imageId-200x200.jpg'),
  }));
});

jest.mock('@/lib/sanity/frontend-client', () => ({
  client: {},
}));

describe('getUrlForSanityImage', () => {
  it('should return the correct URL for a valid image source', () => {
    const source: SanityImageType = {
      _ref: 'image-abc123-200x200-jpg',
      _type: 'reference',
    };

    const url = getUrlForSanityImage(source)?.url();
    expect(url).toBe('https://cdn.sanity.io/images/projectId/dataset/imageId-200x200.jpg');
  });

  it('should return null for an invalid image source', () => {
    const source = null;

    // @ts-ignore - for the sake of the test file not showing an error.
    const url = getUrlForSanityImage(source);
    expect(url).toBe(null);
  });
});
