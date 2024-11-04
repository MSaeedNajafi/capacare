import { Section } from '@/components/section';
import { MasonryComponent } from '@/components/masonry/client';
import { getPageContent } from '@/app/(routes)/gallery/get-page-content/get-page.content';

const STYLES = {
  container: 'content-container',
};

export default async function Gallery() {
  const result = await getPageContent();
  const { galleryTitle, gallerySubtitle } = result;

  return (
    <Section
      sectionTitleVariant="h1"
      sectionTitle={galleryTitle}
      sectionSubtitle={gallerySubtitle}
      isTopSection={true}
      centerText={true}
      highlightWordsFromEnd={1}
    >
      <div className={STYLES.container}>
        <MasonryComponent galleryItems={result.galleryItems} />
      </div>
    </Section>
  );
}
