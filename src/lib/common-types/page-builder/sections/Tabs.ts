import { sectionColors } from '@/components/section';
import { TabItem } from '@/components/tabs/tabs';

export type TabsSection = {
  _type: 'tabsSection';
  _key: string;
  _ref: string;
  tabsData: {
    title: string;
    subtitle: string;
    background: sectionColors;
    tabItems: TabItem[];
  };
};
