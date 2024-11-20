import { Hero } from '@/components/hero';
import { Section } from '@/components/section';
import { Carousel } from 'src/components/carousel';
import { NewsArticle } from '@/lib/common-types/news';
import { NewsSection } from '@/components/news/news-section';
import { HeroSection } from '@/lib/common-types/sections/Hero';
import { CarouselSection } from '@/lib/common-types/sections/Carousel';
import { NewsSection as NewsSectionType } from '@/lib/common-types/sections/News';
import { FormSection } from '@/lib/common-types/sections/Form';

interface PageBuilderProps {
  sections: (HeroSection | CarouselSection | NewsSectionType | FormSection)[];
}

export const PageBuilder = ({ sections }: PageBuilderProps) => {
  console.log(sections);

  return (
    <>
      {sections.map((section) => {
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
                key={section._key}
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
                childrenClassName="flex flex-col items-center"
                sectionTitle={newsTitle}
                sectionSubtitle={newsSubtitle}
                sectionTitleVariant="h2"
              >
                <NewsSection newsArticles={news as NewsArticle[]} />
              </Section>
            ) : null;

          default:
            return null;
        }
      })}
    </>
  );
};
