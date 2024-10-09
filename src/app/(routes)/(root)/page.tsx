import { Hero } from '@/components/hero';
import { Sponsors } from '@/components/sponsors';
import { Section } from '@/components/section';
import { getPageContent } from '@/app/(routes)/(root)/get-page-content/get-page-content';

export default async function Home() {
  const result = await getPageContent();
  const { sponsorSectionTitle, sponsorSectionSubtitle, heroSection, sponsors } = result;

  return (
    <>
      <Section backGroundColor="secondary" verticalPadding={false} horizontalPadding={false}>
        <Hero heroSectionSlides={heroSection.heroSectionSlides} />
      </Section>
      <Section
        backGroundColor="secondary"
        sectionTitle={sponsorSectionTitle}
        sectionSubtitle={sponsorSectionSubtitle}
        sectionTitleVariant="h1"
        sectionSubtitleVariant="p"
      >
        <Sponsors sponsors={sponsors} />
      </Section>
    </>
  );
}
