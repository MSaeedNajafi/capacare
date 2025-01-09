import { generatePageMetadata } from './generate-page-metadata';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';

// Mock the getPageContent function
jest.mock('@/lib/sanity/get-page-content/get-page-content');
const mockedGetPageContent = jest.mocked(getPageContent);

describe('generatePageMetadata', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return default metadata when no SEO data is provided', async () => {
    // Arrange
    mockedGetPageContent.mockResolvedValue({
      seo: undefined,
    });

    // Act
    const metadata = await generatePageMetadata('home');

    // Assert
    expect(metadata).toEqual({
      title: 'Home | Capacare',
      description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
      keywords: undefined,
      openGraph: {
        title: 'Home | Capacare',
        description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
      },
    });
  });

  it('should use SEO data when provided', async () => {
    // Arrange
    const seoData = {
      metaTitle: 'Custom Home Title',
      metaDesc: 'Custom home description',
      keywords: 'healthcare, education, africa',
      shareTitle: 'Share Title',
      shareDesc: 'Share Description',
    };

    mockedGetPageContent.mockResolvedValue({
      seo: seoData,
    });

    // Act
    const metadata = await generatePageMetadata('home');

    // Assert
    expect(metadata).toEqual({
      title: 'Custom Home Title',
      description: 'Custom home description',
      keywords: 'healthcare, education, africa',
      openGraph: {
        title: 'Share Title',
        description: 'Share Description',
      },
    });
  });

  it('should fall back to meta title/desc for OpenGraph when share title/desc not provided', async () => {
    // Arrange
    const seoData = {
      metaTitle: 'Custom Home Title',
      metaDesc: 'Custom home description',
      keywords: 'healthcare, education, africa',
    };

    mockedGetPageContent.mockResolvedValue({
      seo: seoData,
    });

    // Act
    const metadata = await generatePageMetadata('home');

    // Assert
    expect(metadata).toEqual({
      title: 'Custom Home Title',
      description: 'Custom home description',
      keywords: 'healthcare, education, africa',
      openGraph: {
        title: 'Custom Home Title',
        description: 'Custom home description',
      },
    });
  });

  it('should work for different page types', async () => {
    // Arrange
    mockedGetPageContent.mockResolvedValue({
      seo: undefined,
    });

    // Act
    const aboutMetadata = await generatePageMetadata('about');
    const newsMetadata = await generatePageMetadata('news');

    // Assert
    expect(aboutMetadata.title).toBe('About | Capacare');
    expect(newsMetadata.title).toBe('News | Capacare');
  });

  it('should handle partial SEO data', async () => {
    // Arrange
    const seoData = {
      metaTitle: 'Custom Title',
      // metaDesc is intentionally missing
    };

    mockedGetPageContent.mockResolvedValue({
      seo: seoData,
    });

    // Act
    const metadata = await generatePageMetadata('home');

    // Assert
    expect(metadata).toEqual({
      title: 'Custom Title',
      description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
      keywords: undefined,
      openGraph: {
        title: 'Custom Title',
        description: 'Capacare provides medical education and training to increase the number of skilled staff at district hospitals',
      },
    });
  });

  it('should throw an error for invalid page type', async () => {
    // Act & Assert
    // @ts-expect-error Testing invalid page type
    await expect(generatePageMetadata('invalid-page')).rejects.toThrow();
  });
});
