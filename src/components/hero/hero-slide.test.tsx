import { render, screen } from '@testing-library/react';
import { HeroSlide, HeroSlideProps } from './hero-slide';

// Mocks
jest.mock('@/components/sanity-image', () => ({
  SanityImage: ({ imageAlt }: { imageAlt: string }) => <img alt={imageAlt} data-testid="sanity-image" />,
}));

// Mock next/link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

const mockProps: HeroSlideProps = {
  toptitle: 'Welcome to',
  maintitle: 'Our Platform',
  subtitle: 'Discover amazing features',
  image: {
    asset: {
      _ref: 'image-123',
      _type: 'reference',
    },
    alt: 'Hero background',
  },
  ctas: [
    {
      label: 'Get Started',
      href: '/start',
      buttonType: 'btn-primary',
    },
    {
      label: 'Learn More',
      href: 'https://example.com',
      buttonType: 'btn-secondary',
    },
  ],
};

describe('HeroSlide', () => {
  it('renders all text content correctly', () => {
    render(<HeroSlide {...mockProps} />);

    expect(screen.getByText(mockProps.toptitle!)).toBeInTheDocument();
    expect(screen.getByText(mockProps.maintitle)).toBeInTheDocument();
    expect(screen.getByText(mockProps.subtitle)).toBeInTheDocument();
  });

  it('renders without toptitle when not provided', () => {
    const propsWithoutTop = { ...mockProps, toptitle: undefined };
    render(<HeroSlide {...propsWithoutTop} />);

    expect(screen.queryByText(mockProps.toptitle!)).not.toBeInTheDocument();
  });

  it('renders correct number of CTA buttons', () => {
    render(<HeroSlide {...mockProps} />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(mockProps.ctas.length);
  });

  it('handles external links correctly', () => {
    render(<HeroSlide {...mockProps} />);

    const externalLink = screen.getByRole('link', { name: 'Learn More' });
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('handles internal links correctly', () => {
    render(<HeroSlide {...mockProps} />);

    const internalLink = screen.getByRole('link', { name: 'Get Started' });
    expect(internalLink).not.toHaveAttribute('target');
    expect(internalLink).not.toHaveAttribute('rel');
  });

  it('applies correct button styles', () => {
    render(<HeroSlide {...mockProps} />);

    const primaryButton = screen.getByText('Get Started').closest('button');
    const secondaryButton = screen.getByText('Learn More').closest('button');

    expect(primaryButton).toHaveClass('bg-primary-500');
    expect(secondaryButton).toHaveClass('bg-transparent', 'border-secondary');
  });
});
