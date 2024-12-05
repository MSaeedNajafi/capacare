import { sectionColors } from '@/components/section';
import { TabItem } from '@/components/tabs/tabs';
import { SanityImageData } from '@/lib/common-types/image';
import { InformationCard } from '@/lib/common-types/information-card';

export type InformationCardSection = {
  _type: 'informationCardSection';
  _key: string;
  _ref: string;
  informationCardData: {
    title: string;
    subtitle: string;
    background: sectionColors;
    image: SanityImageData;
    informationCards: InformationCard[];
  };
};
