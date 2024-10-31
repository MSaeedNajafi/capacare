import { Hero } from '@/components/hero';
import { Sponsors } from '@/components/sponsors';
import { Section } from '@/components/section';
import { getPageContent } from '@/app/(routes)/(root)/get-page-content/get-page-content';
import { NewsSection } from '@/components/news/news-section';
import { NewsArticle } from '@/lib/common-types/news';
import { CustomSectionColor } from '@/lib/utils/design-tokens/design-tokens';

export default async function Home() {
  const result = await getPageContent();
  const { sponsorSectionTitle, sponsorSectionSubtitle, heroSection, sponsors, newsSectionTitle, newsSectionSubtitle, news } = result;
  return (
    <>
      {/* Hero section. This section is full page width. So no section wrapper is used. */}
      <Hero heroSectionSlides={heroSection.heroSectionSlides} />

      {/* Sponsors section */}
      <Section
        backgroundColor={CustomSectionColor.Secondary}
        sectionTitle={sponsorSectionTitle}
        sectionSubtitle={sponsorSectionSubtitle}
        sectionTitleVariant="h2"
      >
        <Sponsors sponsors={sponsors} />
      </Section>

      {/* News section */}
      {news && news.length && (
        <Section
          childrenClassName="flex flex-col items-center"
          sectionTitle={newsSectionTitle}
          sectionSubtitle={newsSectionSubtitle}
          sectionTitleVariant="h1"
        >
          <NewsSection newsArticles={news as NewsArticle[]} />
        </Section>
      )}
    </>
  );
}
