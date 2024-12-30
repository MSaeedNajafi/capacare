import { PageBuilder } from '@/components/page-builder';
import { DefaultPage } from '@/lib/common-types/page-builder/default-page';
import { getPageContent } from '@/lib/sanity/get-page-content/get-page-content';

export default async function About() {
  const result = await getPageContent<DefaultPage>('about');
  if (result?.pageBuilder) {
    result.pageBuilder.forEach((page, pageIndex) => {
      console.log(`Page ${pageIndex + 1}:`);

      if (page?.aboutData?.reports) {
        page.aboutData.reports.forEach((report, reportIndex) => {
          console.log(`  Report ${reportIndex + 1}:`, report);
        });
      } else {
        console.log('  No reports found for this page.');
      }
    });
  } else {
    console.log('No pageBuilder data found.');
  }

  return <PageBuilder sections={result.pageBuilder} />;
}
