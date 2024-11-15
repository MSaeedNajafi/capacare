import { AnnualReportItem } from '@/lib/common-types/annual-report-item';

export type AboutPageContent = {
  title: string;
  subtitle: string;
  AnnualReportsSectionTitle: string;
  AnnualReportsSectionSubtitle?: string;
  annualReports: AnnualReportItem[];
};
