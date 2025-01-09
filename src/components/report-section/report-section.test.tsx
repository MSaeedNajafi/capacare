import { render, screen } from '@testing-library/react';
import { ReportSection } from './index';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';

// Mock the external dependencies to isolate our component testing
jest.mock('@/lib/utils/get-sanity-image-url/get-sanity-image-url');

// Mock the Next.js Image component to simplify testing
// We replace it with a standard img element while preserving the key props
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, className }: { src: string; alt: string; className: string }) => <img src={src} alt={alt} className={className} />,
}));

describe('ReportSection', () => {
  // Define mock data that represents our expected report structure
  const mockReports = [
    {
      _id: '1',
      pdfTitle: 'Test Report 1',
      thumbnail: { asset: { _ref: 'image-1' } },
      pdfFile: { asset: { url: 'https://example.com/test1.pdf' } },
    },
    {
      _id: '2',
      pdfTitle: 'Test Report 2',
      thumbnail: { asset: { _ref: 'image-2' } },
      pdfFile: { asset: { url: 'https://example.com/test2.pdf' } },
    },
  ];

  // Reset all mocks before each test to ensure test isolation
  beforeEach(() => {
    jest.clearAllMocks();
    // Set up a default mock implementation for the Sanity image URL generator
    (getUrlForSanityImage as jest.Mock).mockImplementation(() => ({
      url: () => 'https://example.com/mock-image.jpg',
    }));
  });

  it('renders reports with correct titles and links', () => {
    render(<ReportSection reports={mockReports} />);

    // Verify that all report titles are displayed correctly
    mockReports.forEach((report) => {
      const titleElement = screen.getByText(report.pdfTitle);
      expect(titleElement).toBeInTheDocument();
    });

    // Check that PDF links are rendered with correct attributes for security and UX
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(mockReports.length);

    links.forEach((link, index) => {
      // Verify URL, target, and security attributes
      expect(link).toHaveAttribute('href', mockReports[index].pdfFile.asset.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('renders images with correct attributes and styling', () => {
    render(<ReportSection reports={mockReports} />);

    // Verify image rendering and attributes
    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(mockReports.length);

    images.forEach((image, index) => {
      // Check image source, alt text for accessibility, and styling classes
      expect(image).toHaveAttribute('src', 'https://example.com/mock-image.jpg');
      expect(image).toHaveAttribute('alt', `Thumbnail for ${mockReports[index].pdfTitle}`);
      expect(image).toHaveAttribute('class', expect.stringContaining('object-cover'));
    });
  });

  it('handles missing thumbnails by not rendering those reports', () => {
    // Mock the image URL generator to simulate a missing thumbnail
    (getUrlForSanityImage as jest.Mock)
      .mockImplementationOnce(() => null) // First report has no thumbnail
      .mockImplementationOnce(() => ({
        // Second report has thumbnail
        url: () => 'https://example.com/mock-image.jpg',
      }));

    render(<ReportSection reports={mockReports} />);

    // Only the report with a valid thumbnail should be rendered
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(1);

    // Verify that only the second report is rendered
    expect(screen.getByText('Test Report 2')).toBeInTheDocument();
    expect(screen.queryByText('Test Report 1')).not.toBeInTheDocument();
  });

  it('handles empty reports array with an empty container', () => {
    render(<ReportSection reports={[]} />);

    // Verify that the container exists but is empty
    const container = screen.getByTestId('report-section-container');
    expect(container).toBeInTheDocument();
    expect(container).toBeEmptyDOMElement();
  });

  it('applies correct responsive classes for layout', () => {
    render(<ReportSection reports={mockReports} />);

    // Verify that the container has all necessary classes for responsive layout
    const container = screen.getByTestId('report-section-container');
    expect(container).toHaveClass(
      'flex', // Enable flexbox layout
      'flex-wrap', // Allow items to wrap
      'justify-center', // Center items on mobile
      'md:flex-row', // Row layout on medium screens
      'md:justify-start', // Left-align items on medium screens
    );
  });

  it('renders each report in a proper card structure', () => {
    render(<ReportSection reports={mockReports} />);

    // Get all report card containers
    const reportCards = screen.getAllByRole('link').map((link) => link.closest('div'));

    reportCards.forEach((card) => {
      // Verify card structure and styling
      expect(card).toHaveClass('flex flex-col');

      // Check that each card contains the required elements
      const link = card?.querySelector('a');
      const title = card?.querySelector('p');
      const imageContainer = card?.querySelector('div[class*="relative"]');

      expect(link).toBeInTheDocument();
      expect(title).toBeInTheDocument();
      expect(imageContainer).toBeInTheDocument();
    });
  });
});
