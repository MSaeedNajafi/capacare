/**
 * PageBuilder Component - A dynamic page section renderer for content-managed pages.
 * Features:
 * - Dynamic section type rendering
 * - First section special handling
 * - Responsive section layouts
 * - Consistent section styling
 *
 * @component
 * @param {Object} props
 * @param {PageBuilderSections} props.sections - Array of section configurations from CMS
 *
 * Supported Section Types:
 * - Hero: Full-width hero section with slides
 * - Carousel: Image carousel with title and descriptions
 * - News: News article grid with "show more" functionality
 * - Form: Contact form section
 * - Gallery: Masonry-style image gallery
 * - Tabs: Tabbed content section with images
 * - InformationCard: Card-based information display
 * - Donate: Payment integration section
 * - Report: Document/report listing section
 *
 * Special Handling:
 * - First section (index === 0):
 *   - Gets special 'centered-header-section' wrapper
 *   - Uses h1 for titles (except hero sections)
 *   - Centers text content
 * - All other sections:
 *   - Use h2 for titles
 *   - Follow standard layout rules
 *
 * Section Features:
 * - Consistent background color handling
 * - Title and subtitle support
 * - Null handling for empty section data
 * - Optional highlight words in titles
 * - Responsive layouts
 *
 * Layout Management:
 * - Section-specific className handling
 * - Consistent spacing between sections
 * - Proper nesting of section content
 */

import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { Carousel } from '@/components/carousels/carousel';
import { NewsArticle } from '@/lib/common-types/news';
import { NewsSection } from '@/components/news/news-section';
import { HeroSection } from '@/lib/common-types/page-builder/sections/Hero';
import { CarouselSection } from '@/lib/common-types/page-builder/sections/Carousel';
import { NewsSection as NewsSectionType } from '@/lib/common-types/page-builder/sections/News';
import { FormSection } from '@/lib/common-types/page-builder/sections/Form';
import { ContactForm } from '@/components/form';
import { MasonryComponent } from '@/components/masonry/client';
import { TabsWrapper } from '@/components/tabs';
import { InformationCardsSection } from '@/components/information-cards';
import { PageBuilderSections } from '@/lib/common-types/page-builder/page-builder-sections';
import { DonateSection } from '@/components/donate';
import { ReportSection } from '@/components/report-section';

interface PageBuilderProps {
  sections: PageBuilderSections;
}

export const PageBuilder = ({ sections }: PageBuilderProps) => {
  // Helper function to wrap content with proper key for top sections
  const wrapContent = (content: React.ReactNode, sectionKey: string) => {
    if (!content) return null;
    return (
      <div key={`wrapper-${sectionKey}`} className="centered-header-section">
        {content}
      </div>
    );
  };

  return (
    <>
      {sections.map((section, index) => {
        const isTopSection = index === 0;
        const titleVariant = isTopSection && section._type !== 'hero' ? 'h1' : 'h2';

        switch (section._type) {
          case 'hero':
            const heroSection = section as HeroSection;
            return heroSection.heroData.slides?.length > 0 ? (
              <Hero
                key={section._key}
                heroSectionSlides={heroSection.heroData.slides.map((slide) => ({
                  toptitle: slide.toptitle,
                  maintitle: slide.maintitle,
                  subtitle: slide.subtitle,
                  image: {
                    asset: slide.image.asset,
                    alt: slide.image.alt,
                  },
                  ctas: slide.ctas.map((cta) => ({
                    label: cta.label,
                    href: cta.href,
                    buttonType: cta.buttonType,
                  })),
                }))}
              />
            ) : null;

          case 'carousel':
            const carouselSection = section as CarouselSection;
            const { title: carouselTitle, subtitle: carouselSubtitle, background: carouselBackground } = carouselSection.carouselData;
            return carouselSection.carouselData?.items?.length > 0 ? (
              <Section
                key={section._key}
                backgroundColor={carouselBackground}
                sectionTitle={carouselTitle}
                sectionSubtitle={carouselSubtitle}
                sectionTitleVariant={titleVariant}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(
                    <Carousel
                      carouselItems={carouselSection.carouselData.items.map((item) => ({
                        name: item.name,
                        location: item.location,
                        description: item.description,
                        url: item.url,
                        image: {
                          asset: item.image.asset,
                          alt: item.image.alt,
                        },
                      }))}
                    />,
                    section._key,
                  )
                ) : (
                  <Carousel
                    carouselItems={carouselSection.carouselData.items.map((item) => ({
                      name: item.name,
                      location: item.location,
                      description: item.description,
                      url: item.url,
                      image: {
                        asset: item.image.asset,
                        alt: item.image.alt,
                      },
                    }))}
                  />
                )}
              </Section>
            ) : null;

          case 'newsSection':
            const newsSection = section as NewsSectionType;
            const {
              title: newsTitle,
              subtitle: newsSubtitle,
              background: newsBackground,
              news,
              showMoreArticles,
              moreArticlesTitle,
            } = newsSection.newsData;
            return news?.length > 0 ? (
              <Section
                key={section._key}
                childrenClassName="flex flex-col items-center"
                backgroundColor={newsBackground}
                sectionTitle={newsTitle}
                sectionSubtitle={newsSubtitle}
                sectionTitleVariant={titleVariant}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(
                    <NewsSection newsArticles={news as NewsArticle[]} showMoreNews={showMoreArticles} moreArticlesTitle={moreArticlesTitle} />,
                    section._key,
                  )
                ) : (
                  <NewsSection newsArticles={news as NewsArticle[]} showMoreNews={showMoreArticles} moreArticlesTitle={moreArticlesTitle} />
                )}
              </Section>
            ) : null;

          case 'formSection':
            const formSection = section as FormSection;
            const { title: contactTitle, subtitle: contactSubtitle, background: formBackground } = formSection.formData;
            return formSection?.formData ? (
              <Section
                key={section._key}
                backgroundColor={formBackground}
                sectionTitleVariant={titleVariant}
                sectionTitle={contactTitle}
                sectionSubtitle={contactSubtitle}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? wrapContent(<ContactForm form={formSection.formData} />, section._key) : <ContactForm form={formSection.formData} />}
              </Section>
            ) : null;

          case 'gallerySection':
            const { background: galleryBackground, galleryItems, title: galleryTitle, subtitle: gallerySubtitle } = section.galleryData;
            return galleryItems?.length ? (
              <Section
                key={section._key}
                sectionTitleVariant={titleVariant}
                sectionTitle={galleryTitle}
                sectionSubtitle={gallerySubtitle}
                backgroundColor={galleryBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(<MasonryComponent galleryItems={galleryItems} />, section._key)
                ) : (
                  <MasonryComponent galleryItems={galleryItems} />
                )}
              </Section>
            ) : null;

          case 'tabsSection':
            const { title: tabsTitle, subtitle: tabsSubtitle, background: tabsBackground, image: tabsImage, tabItems } = section.tabsData;
            return tabItems?.length ? (
              <Section
                key={section._key}
                sectionTitleVariant={titleVariant}
                sectionTitle={tabsTitle}
                sectionSubtitle={tabsSubtitle}
                backgroundColor={tabsBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(<TabsWrapper tabConfig={tabItems} wrapperImage={tabsImage} />, section._key)
                ) : (
                  <TabsWrapper tabConfig={tabItems} wrapperImage={tabsImage} />
                )}
              </Section>
            ) : null;

          case 'informationCardSection':
            const {
              title: informationCardTitle,
              subtitle: informationCardSubtitle,
              background: informationCardBackground,
              image: informationCardImage,
              informationCards,
            } = section.informationCardData;

            return informationCards?.length ? (
              <Section
                key={section._key}
                sectionTitleVariant={titleVariant}
                sectionTitle={informationCardTitle}
                sectionSubtitle={informationCardSubtitle}
                backgroundColor={informationCardBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(<InformationCardsSection featuredImage={informationCardImage} informationCards={informationCards} />, section._key)
                ) : (
                  <InformationCardsSection featuredImage={informationCardImage} informationCards={informationCards} />
                )}
              </Section>
            ) : null;

          case 'donateSection':
            const {
              title: donateTitle,
              subtitle: donateSubtitle,
              image: donateImage,
              background: donateBackground,
              bankTransferDetailsSectionTitle,
              bankTransferDetails,
              countryPaymentMethods,
              defaultInternationalDonorboxForm,
              countryDonorboxForms,
            } = section.donateData;

            return section?.donateData ? (
              <Section
                key={section._key}
                sectionTitleVariant={titleVariant}
                sectionTitle={donateTitle}
                sectionSubtitle={donateSubtitle}
                backgroundColor={donateBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {isTopSection ? (
                  wrapContent(
                    <DonateSection
                      bankTransferDetails={bankTransferDetails}
                      bankTransferDetailsSectionTitle={bankTransferDetailsSectionTitle}
                      featuredImage={donateImage}
                      countryPaymentMethods={countryPaymentMethods}
                      defaultInternationalDonorboxForm={defaultInternationalDonorboxForm}
                      countryDonorboxForms={countryDonorboxForms}
                    />,
                    section._key,
                  )
                ) : (
                  <DonateSection
                    bankTransferDetails={bankTransferDetails}
                    bankTransferDetailsSectionTitle={bankTransferDetailsSectionTitle}
                    featuredImage={donateImage}
                    countryPaymentMethods={countryPaymentMethods}
                    defaultInternationalDonorboxForm={defaultInternationalDonorboxForm}
                    countryDonorboxForms={countryDonorboxForms}
                  />
                )}
              </Section>
            ) : null;

          case 'reportSection':
            const { reportsSectionTitle, reportsSectionSubtitle, reports, background } = section.aboutData;
            return reports?.length ? (
              <Section
                key={section._key}
                sectionTitle={reportsSectionTitle}
                sectionTitleVariant={titleVariant}
                sectionSubtitle={reportsSectionSubtitle}
                backgroundColor={background}
                isTopSection={isTopSection}
                centerText={isTopSection}
                highlightWordsFromEnd={1}
              >
                {isTopSection ? wrapContent(<ReportSection reports={reports} />, section._key) : <ReportSection reports={reports} />}
              </Section>
            ) : null;

          default:
            return null;
        }
      })}
    </>
  );
};
