import { PageBuilder } from '@/components/page-builder';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';

export const generateMetadata = () => generatePageMetadata('galleryPage');

export default async function Gallery() {
  const result = await getPageContent<DefaultPage>('galleryPage');
  return <PageBuilder sections={result.pageBuilder} />;
}
