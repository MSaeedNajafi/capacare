import { sectionColors } from '@/components/section';
import { TabItem } from '@/components/tabs/tabs';
import { SanityImageData } from '@/lib/common-types/image';

export type TabsSection = {
  _type: 'tabsSection';
  _key: string;
  _ref: string;
  tabsData: {
    title: string;
    subtitle: string;
    background: sectionColors;
    image: SanityImageData;
    tabItems: TabItem[];
  };
};
