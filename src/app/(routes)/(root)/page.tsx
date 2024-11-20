import { getPageContent } from '@/app/(routes)/(root)/get-page-content/get-page-content';
import { Hero } from '@/components/hero';
import { NewsSection } from '@/components/news/news-section';
import { Section } from '@/components/section';
import { Carousel } from 'src/components/carousel';
import { NewsArticle } from '@/lib/common-types/news';

export default async function Home() {
  const result = await getPageContent();
  const { sponsorSectionTitle, sponsorSectionSubtitle, heroSection, sponsors, newsSectionTitle, newsSectionSubtitle, news } = result;

  return (
    <>
      {/* Hero section. This section is full page width. So no section wrapper is used. Hero section contains the page h1 header.*/}
      <Hero heroSectionSlides={heroSection.heroSectionSlides} />

      {/* Sponsors section */}
      <Section backgroundColor="secondary" sectionTitle={sponsorSectionTitle} sectionSubtitle={sponsorSectionSubtitle} sectionTitleVariant="h2">
        <Carousel carouselItems={sponsors} />
      </Section>

      {/* News section */}
      {news && news.length && (
        <Section
          childrenClassName="flex flex-col items-center"
          sectionTitle={newsSectionTitle}
          sectionSubtitle={newsSectionSubtitle}
          sectionTitleVariant="h2"
        >
          <NewsSection newsArticles={news as NewsArticle[]} />
        </Section>
      )}
    </>
  );
}
