import { PageBuilder } from '@/components/page-builder';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';

export const generateMetadata = () => generatePageMetadata('news');

export default async function News() {
  const result = await getPageContent<DefaultPage>('news');
  return <PageBuilder sections={result.pageBuilder} />;
}
