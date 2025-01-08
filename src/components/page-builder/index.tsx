import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { Carousel } from 'src/components/carousel';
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
  return (
    <>
      {sections.map((section, index) => {
        const isTopSection = index === 0;
        const titleVariant = isTopSection && section._type !== 'hero' ? 'h1' : 'h2';

        const wrapContent = (content: React.ReactNode) => {
          if (isTopSection && section._type !== 'hero') {
            return <div className="centered-header-section">{content}</div>;
          }
          return content;
        };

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
                key={carouselSection._key}
                backgroundColor={carouselBackground}
                sectionTitle={carouselTitle}
                sectionSubtitle={carouselSubtitle}
                sectionTitleVariant={titleVariant}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(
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
                key={newsSection._key}
                childrenClassName="flex flex-col items-center"
                backgroundColor={newsBackground}
                sectionTitle={newsTitle}
                sectionSubtitle={newsSubtitle}
                sectionTitleVariant={titleVariant}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(
                  <NewsSection newsArticles={news as NewsArticle[]} showMoreNews={showMoreArticles} moreArticlesTitle={moreArticlesTitle} />,
                )}
              </Section>
            ) : null;

          case 'formSection':
            const formSection = section as FormSection;
            const { title: contactTitle, subtitle: contactSubtitle, background: formBackground } = formSection.formData;

            return formSection?.formData ? (
              <Section
                key={formSection._key}
                backgroundColor={formBackground}
                sectionTitleVariant={titleVariant}
                sectionTitle={contactTitle}
                sectionSubtitle={contactSubtitle}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(<ContactForm form={formSection.formData} />)}
              </Section>
            ) : null;

          case 'gallerySection':
            const { background: galleryBackground, galleryItems } = section.galleryData;
            return galleryItems?.length ? (
              <Section
                sectionTitleVariant={titleVariant}
                sectionTitle={section.galleryData.title}
                sectionSubtitle={section.galleryData.subtitle}
                backgroundColor={galleryBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(<MasonryComponent galleryItems={galleryItems} />)}
              </Section>
            ) : null;

          case 'tabsSection':
            const { title: tabsTitle, subtitle: tabsSubtitle, background: tabsBackground, image: tabsImage, tabItems } = section.tabsData;

            return tabItems?.length ? (
              <Section
                sectionTitleVariant={titleVariant}
                sectionTitle={tabsTitle}
                sectionSubtitle={tabsSubtitle}
                backgroundColor={tabsBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(<TabsWrapper tabConfig={tabItems} wrapperImage={tabsImage} />)}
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
                sectionTitleVariant={titleVariant}
                sectionTitle={informationCardTitle}
                sectionSubtitle={informationCardSubtitle}
                backgroundColor={informationCardBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(<InformationCardsSection featuredImage={informationCardImage} informationCards={informationCards} />)}
              </Section>
            ) : null;

          case 'donateSection':
            const {
              title: donateTitle,
              subtitle: donateSubtitle,
              image: donateImage,
              background: donateBackground,
              stripeDonationCardTitle,
              stripeDonationButtonText,
              stripeDonationModalTitle,
              bankTransferDetailsSectionTitle,
              bankTransferDetails,
              countryPaymentMethods,
            } = section.donateData;

            return section?.donateData ? (
              <Section
                sectionTitleVariant={titleVariant}
                sectionTitle={donateTitle}
                sectionSubtitle={donateSubtitle}
                backgroundColor={donateBackground}
                highlightWordsFromEnd={1}
                isTopSection={isTopSection}
                centerText={isTopSection}
              >
                {wrapContent(
                  <DonateSection
                    stripeDonationCardTitle={stripeDonationCardTitle}
                    bankTransferDetails={bankTransferDetails}
                    bankTransferDetailsSectionTitle={bankTransferDetailsSectionTitle}
                    stripeDonationModalTitle={stripeDonationModalTitle}
                    stripeDonationButtonText={stripeDonationButtonText}
                    featuredImage={donateImage}
                    countryPaymentMethods={countryPaymentMethods}
                  />,
                )}
              </Section>
            ) : null;

          case 'reportSection':
            const { reportsSectionTitle, reportsSectionSubtitle, reports, background } = section.aboutData;
            return reports?.length ? (
              <Section
                sectionTitle={reportsSectionTitle}
                sectionTitleVariant="h2"
                sectionSubtitle={reportsSectionSubtitle}
                backgroundColor={background}
                isTopSection={isTopSection}
                centerText={isTopSection}
                highlightWordsFromEnd={1}
              >
                {wrapContent(<ReportSection reports={reports} />)}
              </Section>
            ) : null;

          default:
            return null;
        }
      })}
    </>
  );
};
