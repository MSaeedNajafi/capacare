import { AnnualReportItem } from '@/lib/common-types/annual-report-item';
import { sectionColors } from '@/components/section';

export type AnnualReportSection = {
  _type: 'annualReportSection';
  _key: string;
  _ref: string;
  aboutData: {
    title: string;
    subtitle: string;
    AnnualReportsSectionTitle: string;
    AnnualReportsSectionSubtitle: string;
    background: sectionColors;
    annualReports: AnnualReportItem[];
  };
};
