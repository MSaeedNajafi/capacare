import { PageBuilder } from '@/components/page-builder';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';

export const generateMetadata = () => generatePageMetadata('donate');

export default async function Home() {
  const result = await getPageContent<DefaultPage>('donate');
  return <PageBuilder sections={result.pageBuilder} />;
}
