import { AnnualReportItem } from '@/lib/common-types/annual-report-item';

export type AnnualReportSection = {
  _type: 'annualReportSection';
  _key: string;
  _ref: string;
  aboutData: {
    title: string;
    subtitle: string;
    AnnualReportsSectionTitle: string;
    AnnualReportsSectionSubtitle: string;
    annualReports: AnnualReportItem[];
  };
};
