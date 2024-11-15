import { AnnualReportItem } from '@/lib/common-types/annual-report-item';

export type AboutPageContent = {
  title: string;
  subtitle: string;
  annualReportsSectionTitle: string;
  annualReportsSectionSubtitle?: string;
  annualReports: AnnualReportItem[];
};
