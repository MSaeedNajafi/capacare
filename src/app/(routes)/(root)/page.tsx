import { Hero } from '@/components/hero';
import { Sponsors } from '@/components/sponsors';
import { Section } from '@/components/section';
import { getPageContent } from '@/app/(routes)/(root)/get-page-content/get-page-content';
import { NewsSection } from '@/components/news/news-section';
import { NewsArticle } from '@/lib/common-types/news';
import { FullScreenSection } from '@/components/full-screen-section';

export default async function Home() {
  const result = await getPageContent();
  const { sponsorSectionTitle, sponsorSectionSubtitle, heroSection, sponsors, newsSectionTitle, newsSectionSubtitle, news } = result;

  return (
    <>
      {/* Hero section */}
      <FullScreenSection backgroundColor="secondary" verticalPadding={false} horizontalPadding={false}>
        <Hero heroSectionSlides={heroSection.heroSectionSlides} />
      </FullScreenSection>

      {/*<Section backgroundColor="secondary" verticalPadding={false} horizontalPadding={false}>*/}
      {/*  <Hero heroSectionSlides={heroSection.heroSectionSlides} />*/}
      {/*</Section>*/}

      {/* Sponsors section */}
      <Section backgroundColor="secondary" sectionTitle={sponsorSectionTitle} sectionSubtitle={sponsorSectionSubtitle} sectionTitleVariant="h2">
        <Sponsors sponsors={sponsors} />
      </Section>

      {/*<Section backgroundColor="secondary" sectionTitle={sponsorSectionTitle} sectionSubtitle={sponsorSectionSubtitle} sectionTitleVariant="h1">*/}
      {/*  <Sponsors sponsors={sponsors} />*/}
      {/*</Section>*/}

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
