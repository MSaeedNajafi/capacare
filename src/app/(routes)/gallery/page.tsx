import { Section } from '@/components/section';
import { MasonryComponent } from '@/components/masonry/client';
import { getPageContent } from '@/app/(routes)/gallery/get-page-content/get-page.content';

export default async function Gallery() {
  const result = await getPageContent();
  const { galleryTitle, gallerySubtitle } = result;

  return (
    <Section sectionTitle={galleryTitle} sectionSubtitle={gallerySubtitle} sectionTitleVariant="h2">
      <MasonryComponent galleryItems={result.galleryItems} />
    </Section>
  );
}
