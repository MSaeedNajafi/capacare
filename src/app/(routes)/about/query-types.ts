import { ReportItem } from '@/lib/common-types/report-item';

export type AboutPageContent = {
  title: string;
  subtitle: string;
  reportsSectionTitle: string;
  reportsSectionSubtitle?: string;
  reports: ReportItem[];
};
