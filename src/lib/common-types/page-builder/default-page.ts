import { PageBuilderSections } from '@/lib/common-types/page-builder/page-builder-sections';
import { Seo } from '@/lib/common-types/seo';

export type DefaultPage = {
  title: string;
  pageBuilder: PageBuilderSections;
  seo?: Seo;
};
