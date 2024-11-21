import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { Carousel } from 'src/components/carousel';
import { NewsArticle } from '@/lib/common-types/news';
import { NewsSection } from '@/components/news/news-section';
import { HeroSection } from '@/lib/common-types/sections/Hero';
import { CarouselSection } from '@/lib/common-types/sections/Carousel';
import { NewsSection as NewsSectionType } from '@/lib/common-types/sections/News';
import { FormSection } from '@/lib/common-types/sections/Form';
import { ContactForm } from '@/components/form';
import { GallerySection } from '@/lib/common-types/sections/Gallery';
import { MasonryComponent } from '@/components/masonry/client';

interface PageBuilderProps {
  sections: (HeroSection | CarouselSection | NewsSectionType | FormSection | GallerySection)[];
}

export const PageBuilder = ({ sections }: PageBuilderProps) => {
  return (
    <>
      {sections.map((section, index) => {
        // Todo: Use index to define the top section styles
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
            const { title: carouselTitle, subtitle: carouselSubtitle } = carouselSection.carouselData;
            return carouselSection.carouselData.items?.length > 0 ? (
              <Section
                key={carouselSection._key}
                backgroundColor="secondary"
                sectionTitle={carouselTitle}
                sectionSubtitle={carouselSubtitle}
                sectionTitleVariant="h2"
              >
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
              </Section>
            ) : null;

          case 'newsSection':
            const newsSection = section as NewsSectionType;
            const { title: newsTitle, subtitle: newsSubtitle, news } = newsSection.newsData;
            return news?.length > 0 ? (
              <Section
                key={newsSection._key}
                childrenClassName="flex flex-col items-center"
                sectionTitle={newsTitle}
                sectionSubtitle={newsSubtitle}
                sectionTitleVariant="h2"
              >
                <NewsSection newsArticles={news as NewsArticle[]} />
              </Section>
            ) : null;

          case 'formSection':
            const formSection = section as FormSection;
            const { title: contactTitle, subtitle: contactSubtitle } = formSection.formData;

            return formSection.formData ? (
              <Section
                key={formSection._key}
                sectionTitleVariant="h2"
                sectionTitle={contactTitle}
                sectionSubtitle={contactSubtitle}
                highlightWordsFromEnd={1}
              >
                <ContactForm form={formSection.formData} />
              </Section>
            ) : null;

          case 'gallery':
            const { galleryTitle, gallerySubtitle, galleryItems } = section.galleryData;
            return galleryItems.length ? (
              <Section
                sectionTitleVariant="h2" // Todo: Should get automatically if is top section and not a hero.
                sectionTitle={galleryTitle}
                sectionSubtitle={gallerySubtitle}
                isTopSection={true} // Todo: Should get automatically if is top section and not a hero.
                centerText={true} // Todo: Should get automatically if is top section and not a hero.
                highlightWordsFromEnd={1}
              >
                {/* Todo: Refactor this to be more understandable */}
                <div className="content-container">
                  <MasonryComponent galleryItems={galleryItems} />
                </div>
              </Section>
            ) : null;

          default:
            return null;
        }
      })}
    </>
  );
};
