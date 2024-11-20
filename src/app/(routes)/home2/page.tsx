import { Hero } from '@/components/hero';
import { NewsSection } from '@/components/news/news-section';
import { Section } from '@/components/section';
import { Sponsors } from '@/components/sponsors';
import { NewsArticle } from '@/lib/common-types/news';
import { getPageContent } from '@/app/(routes)/home2/get-page-content/get-page-content';
import { CarouselSection, HeroSection } from '@/app/(routes)/home2/query-types';

export default async function Home() {
  const result = await getPageContent();

  console.log(result);

  const heroSection = result.pageBuilder.find((section) => section._type === 'hero') as HeroSection | undefined;
  console.log(JSON.stringify(heroSection, null, 2));
  const carouselSection = result.pageBuilder.find((section) => section._type === 'carousel') as CarouselSection | undefined;

  // Get the hero slides data
  const heroSlides = heroSection?.heroData.slides;
  const carouselItems = carouselSection?.carouselData.items;

  // console.log(JSON.stringify(heroSection, null, 2));

  return (
    <>
      {/* Hero section */}
      {heroSlides && heroSlides.length > 0 && (
        <Hero
          heroSectionSlides={heroSlides.map((slide) => ({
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
      )}

      {/* Carousel/Sponsors section */}
      {/*{carouselItems && carouselItems.length > 0 && (*/}
      {/*  <Section*/}
      {/*    backgroundColor="secondary"*/}
      {/*    sectionTitle={carouselSection.carouselData.title}*/}
      {/*    sectionTitleVariant="h2"*/}
      {/*  >*/}
      {/*    <Sponsors*/}
      {/*      sponsors={carouselItems.map(item => ({*/}
      {/*        sponsorName: item.name,*/}
      {/*        sponsorLocation: item.location,*/}
      {/*        sponsorDescription: item.description,*/}
      {/*        sponsorUrl: item.url,*/}
      {/*        sponsorLogo: {*/}
      {/*          image: item.image.asset,*/}
      {/*          alt: item.image.alt*/}
      {/*        }*/}
      {/*      }))}*/}
      {/*    />*/}
      {/*  </Section>*/}
      {/*)}*/}

      {/* News section remains commented out since it's not in current data structure */}
    </>
  );
}
