import { PageBuilder } from '@/components/page-builder';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';

export const generateMetadata = () => generatePageMetadata('trainer');

export default async function Trainer() {
  const result = await getPageContent<DefaultPage>('trainer');
  return <PageBuilder sections={result.pageBuilder} />;
}
