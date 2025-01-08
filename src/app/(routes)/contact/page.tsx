import { PageBuilder } from '@/components/page-builder';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';

export const generateMetadata = () => generatePageMetadata('contact');

export default async function Contact() {
  const result = await getPageContent<DefaultPage>('contact');
  return <PageBuilder sections={result.pageBuilder} />;
}
