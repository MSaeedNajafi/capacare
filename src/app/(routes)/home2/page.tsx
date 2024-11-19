import { Hero } from '@/components/hero';
import { NewsSection } from '@/components/news/news-section';
import { Section } from '@/components/section';
import { Sponsors } from '@/components/sponsors';
import { NewsArticle } from '@/lib/common-types/news';
import { getPageContent } from '@/app/(routes)/home2/get-page-content/get-page-content';

export default async function Home() {
  const result = await getPageContent();
  const { hero } = result;

  console.log(result);

  return (
    <>
      {/* Hero section. This section is full page width. So no section wrapper is used. Hero section contains the page h1 header.*/}
      {/*<Hero heroSectionSlides={hero.heroSlides} />*/}

      {/* Sponsors section */}
      {/*<Section backgroundColor="secondary" sectionTitle={sponsorSectionTitle} sectionSubtitle={sponsorSectionSubtitle} sectionTitleVariant="h2">*/}
      {/*  <Sponsors sponsors={sponsors} />*/}
      {/*</Section>*/}

      {/* News section */}
      {/*{news && news.length && (*/}
      {/*  <Section*/}
      {/*    childrenClassName="flex flex-col items-center"*/}
      {/*    sectionTitle={newsSectionTitle}*/}
      {/*    sectionSubtitle={newsSectionSubtitle}*/}
      {/*    sectionTitleVariant="h2"*/}
      {/*  >*/}
      {/*    <NewsSection newsArticles={news as NewsArticle[]} />*/}
      {/*  </Section>*/}
      {/*)}*/}
    </>
  );
}
