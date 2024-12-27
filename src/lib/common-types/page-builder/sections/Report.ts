import { ReportItem } from '@/lib/common-types/report-item';
import { sectionColors } from '@/components/section';

export type ReportSection = {
  _type: 'reportSection';
  _key: string;
  _ref: string;
  aboutData: {
    title: string;
    subtitle: string;
    reportsSectionTitle: string;
    reportsSectionSubtitle: string;
    background: sectionColors;
    reports: ReportItem[];
  };
};
