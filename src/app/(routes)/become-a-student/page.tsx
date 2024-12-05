import { PageBuilder } from '@/components/page-builder';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';

export default async function Student() {
  const result = await getPageContent<DefaultPage>('student');
  return <PageBuilder sections={result.pageBuilder} />;
}
