import { render } from '@testing-library/react';
import { PageBuilder } from './index';
import { sectionColors } from '@/components/section';

// Mock all components used in PageBuilder
jest.mock('@/components/hero', () => ({
  Hero: jest.fn(({ heroSectionSlides }) => (
    <div key={`hero-${heroSectionSlides[0]?.maintitle}`} data-testid="hero-section" data-slides={JSON.stringify(heroSectionSlides)} />
  )),
}));

jest.mock('@/components/section', () => ({
  Section: jest.fn(({ children, backgroundColor, sectionTitle, sectionSubtitle, sectionTitleVariant }) => (
    <div
      data-testid="section-wrapper"
      data-background-color={backgroundColor}
      data-section-title={sectionTitle}
      data-section-subtitle={sectionSubtitle}
      data-section-title-variant={sectionTitleVariant}
    >
      {children}
    </div>
  )),
}));

jest.mock('@/components/carousels/carousel', () => ({
  Carousel: jest.fn(({ carouselItems }) => (
    <div key={`carousel-${carouselItems[0]?.name}`} data-testid="carousel-section" data-items={JSON.stringify(carouselItems)} />
  )),
}));

jest.mock('@/components/news/news-section', () => ({
  NewsSection: jest.fn(({ newsArticles, showMoreNews, moreArticlesTitle }) => (
    <div
      key={`news-${newsArticles[0]?.title}`}
      data-testid="news-section"
      data-articles={JSON.stringify(newsArticles)}
      data-show-more={showMoreNews}
      data-more-title={moreArticlesTitle}
    />
  )),
}));

jest.mock('@/components/form', () => ({
  ContactForm: jest.fn(({ form }) => <div key={`form-${form.title}`} data-testid="contact-form-section" data-form={JSON.stringify(form)} />),
}));

jest.mock('@/components/masonry/client', () => ({
  MasonryComponent: jest.fn(({ galleryItems }) => (
    <div key={`gallery-${galleryItems[0]?.image.alt}`} data-testid="gallery-section" data-items={JSON.stringify(galleryItems)} />
  )),
}));

jest.mock('@/components/tabs', () => ({
  TabsWrapper: jest.fn(({ tabConfig, wrapperImage }) => (
    <div
      key={`tabs-${tabConfig[0]?.title}`}
      data-testid="tabs-section"
      data-config={JSON.stringify(tabConfig)}
      data-image={JSON.stringify(wrapperImage)}
    />
  )),
}));

jest.mock('@/components/information-cards', () => ({
  InformationCardsSection: jest.fn(({ featuredImage, informationCards }) => (
    <div
      key={`info-${informationCards[0]?.title}`}
      data-testid="info-cards-section"
      data-image={JSON.stringify(featuredImage)}
      data-cards={JSON.stringify(informationCards)}
    />
  )),
}));

jest.mock('@/components/donate', () => ({
  DonateSection: jest.fn((props) => (
    <div key={`donate-${props.stripeDonationCardTitle}`} data-testid="donate-section" data-props={JSON.stringify(props)} />
  )),
}));

jest.mock('@/components/report-section', () => ({
  ReportSection: jest.fn(({ reports }) => (
    <div key={`report-${reports[0]?.title}`} data-testid="report-section" data-reports={JSON.stringify(reports)} />
  )),
}));

const createHeroSection = (key = 'hero-1') => ({
  _type: 'hero',
  _key: key,
  _ref: 'reference_id',
  heroData: {
    slides: [
      {
        toptitle: 'Top Title',
        maintitle: 'Main Title',
        subtitle: 'Subtitle',
        image: { asset: 'image-1', alt: 'Alt Text' },
        ctas: [{ label: 'CTA', href: '/link', buttonType: 'primary' }],
      },
    ],
  },
});

const createCarouselSection = (key = 'carousel-1') => ({
  _type: 'carousel' as const,
  _key: key,
  _ref: 'carousel',
  carouselData: {
    title: 'Carousel Title',
    subtitle: 'Carousel Subtitle',
    background: 'bg-white' as sectionColors,
    items: [
      {
        name: 'Item 1',
        location: 'Location 1',
        description: 'Description 1',
        url: '/url1',
        image: { asset: 'image-1', alt: 'Alt 1' },
      },
    ],
  },
});

const createNewsSection = (key = 'news-1') => ({
  _type: 'newsSection',
  _key: key,
  _ref: 'reference_id',
  newsData: {
    title: 'News Title',
    subtitle: 'News Subtitle',
    background: 'gray',
    news: [{ title: 'News 1', date: '2024-01-01' }],
    showMoreArticles: true,
    moreArticlesTitle: 'More News',
  },
});

const createFormSection = (key = 'form-1') => ({
  _type: 'formSection',
  _key: key,
  _ref: 'reference_id',
  formData: {
    title: 'Contact Form',
    subtitle: 'Get in touch',
    background: 'white',
    fields: [
      { label: 'Name', type: 'text', required: true },
      { label: 'Email', type: 'email', required: true },
    ],
  },
});

const createGallerySection = (key = 'gallery-1') => ({
  _type: 'gallerySection',
  _key: key,
  _ref: 'reference_id',
  galleryData: {
    title: 'Gallery Title',
    subtitle: 'Gallery Subtitle',
    background: 'white',
    galleryItems: [{ image: { asset: 'image-1', alt: 'Gallery Image 1' } }],
  },
});

const createTabsSection = (key = 'tabs-1') => ({
  _type: 'tabsSection',
  _key: key,
  _ref: 'reference_id',
  tabsData: {
    title: 'Tabs Title',
    subtitle: 'Tabs Subtitle',
    background: 'white',
    image: { asset: 'image-1', alt: 'Tabs Image' },
    tabItems: [{ title: 'Tab 1', content: 'Tab 1 content' }],
  },
});

const createInformationCardSection = (key = 'info-1') => ({
  _type: 'informationCardSection',
  _key: key,
  _ref: 'reference_id',
  informationCardData: {
    title: 'Information Cards',
    subtitle: 'Learn More',
    background: 'white',
    image: { asset: 'image-1', alt: 'Info Cards Image' },
    informationCards: [{ title: 'Card 1', description: 'Card 1 description' }],
  },
});

const createDonateSection = (key = 'donate-1') => ({
  _type: 'donateSection',
  _key: key,
  _ref: 'reference_id',
  donateData: {
    title: 'Donate',
    subtitle: 'Support Our Cause',
    background: 'white',
    image: { asset: 'image-1', alt: 'Donate Image' },
    stripeDonationCardTitle: 'Donate with Stripe',
    stripeDonationButtonText: 'Donate Now',
    stripeDonationModalTitle: 'Make a Donation',
    bankTransferDetailsSectionTitle: 'Bank Transfer Details',
    bankTransferDetails: [],
    countryPaymentMethods: [],
  },
});

const createReportSection = (key = 'report-1') => ({
  _type: 'reportSection',
  _key: key,
  _ref: 'reference_id',
  aboutData: {
    reportsSectionTitle: 'Reports',
    reportsSectionSubtitle: 'Our Publications',
    background: 'white',
    reports: [{ title: 'Report 1', description: 'Report 1 description' }],
  },
});

describe('PageBuilder', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders nothing when no sections are provided', () => {
    const { container } = render(<PageBuilder sections={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders all section types correctly', () => {
    const sections = [
      createHeroSection('1'),
      createCarouselSection('2'),
      createNewsSection('3'),
      createFormSection('4'),
      createGallerySection('5'),
      createTabsSection('6'),
      createInformationCardSection('7'),
      createDonateSection('8'),
      createReportSection('9'),
    ];

    // @ts-ignore
    const { getByTestId } = render(<PageBuilder sections={sections} />);

    // Verify each section is rendered
    expect(getByTestId('hero-section')).toBeInTheDocument();
    expect(getByTestId('carousel-section')).toBeInTheDocument();
    expect(getByTestId('news-section')).toBeInTheDocument();
    expect(getByTestId('contact-form-section')).toBeInTheDocument();
    expect(getByTestId('gallery-section')).toBeInTheDocument();
    expect(getByTestId('tabs-section')).toBeInTheDocument();
    expect(getByTestId('info-cards-section')).toBeInTheDocument();
    expect(getByTestId('donate-section')).toBeInTheDocument();
    expect(getByTestId('report-section')).toBeInTheDocument();

    // Verify data passed to sections
    expect(JSON.parse(getByTestId('hero-section').dataset.slides || '[]')[0].maintitle).toBe('Main Title');
    expect(JSON.parse(getByTestId('carousel-section').dataset.items || '[]')[0].name).toBe('Item 1');
    expect(JSON.parse(getByTestId('news-section').dataset.articles || '[]')[0].title).toBe('News 1');
    expect(JSON.parse(getByTestId('contact-form-section').dataset.form || '{}').fields).toHaveLength(2);
    expect(JSON.parse(getByTestId('gallery-section').dataset.items || '[]')[0].image.alt).toBe('Gallery Image 1');
    expect(JSON.parse(getByTestId('tabs-section').dataset.config || '[]')[0].title).toBe('Tab 1');
    expect(JSON.parse(getByTestId('info-cards-section').dataset.cards || '[]')[0].title).toBe('Card 1');
    expect(JSON.parse(getByTestId('donate-section').dataset.props || '{}').stripeDonationCardTitle).toBe('Donate with Stripe');
    expect(JSON.parse(getByTestId('report-section').dataset.reports || '[]')[0].title).toBe('Report 1');
  });

  it('applies h1 variant to first non-hero section', () => {
    const sections = [createCarouselSection()];
    // @ts-ignore
    const { getByTestId } = render(<PageBuilder sections={sections} />);

    expect(getByTestId('section-wrapper')).toHaveAttribute('data-section-title-variant', 'h1');
  });

  it('applies h2 variant to non-first sections', () => {
    const sections = [createHeroSection(), createCarouselSection()];
    // @ts-ignore
    const { getAllByTestId } = render(<PageBuilder sections={sections} />);

    const wrappers = getAllByTestId('section-wrapper');
    expect(wrappers[0]).toHaveAttribute('data-section-title-variant', 'h2');
  });

  it('handles empty section data gracefully', () => {
    const emptySection = {
      _type: 'hero',
      _key: 'empty',
      heroData: { slides: [] },
    };

    // @ts-ignore
    const { container } = render(<PageBuilder sections={[emptySection]} />);
    expect(container.firstChild).toBeNull();
  });
});
