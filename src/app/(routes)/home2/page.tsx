import { PageBuilder } from '@/components/page-builder';
import { getPageContent } from '@/app/(routes)/home2/get-page-content/get-page-content';

export default async function Home() {
  const result = await getPageContent();
  return <PageBuilder sections={result.pageBuilder} />;
}
