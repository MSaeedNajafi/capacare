import { PageBuilder } from '@/components/page-builder';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';

export default async function About() {
  const result = await getPageContent<DefaultPage>('about');
  console.log('--> result ', JSON.stringify(result, null, 2));
  // console.log('--> result ', result);
  return <PageBuilder sections={result.pageBuilder} />;
}
