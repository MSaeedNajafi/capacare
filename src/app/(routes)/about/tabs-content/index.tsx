'use client';

import { MdAssignment, MdCardGiftcard, MdPeople } from 'react-icons/md';
import { TabsWrapper } from '@/components/tabs';

const MyTab: React.FC = () => {
  return <div>Tab Content</div>; // Example content for the tab
};

const TRAINER_TAB_CONFIG = [
  {
    key: 'who-we-need',
    title: 'Who We Need',
    Icon: MdPeople,
    Content: MyTab,
  },
  {
    key: 'what-we-expect',
    title: 'What We Expect',
    Icon: MdAssignment,
    Content: MyTab,
  },
  {
    key: 'what-we-offer',
    title: 'What We Offer',
    Icon: MdCardGiftcard,
    Content: MyTab,
  },
];

export const AbouTabContent = () => {
  return <TabsWrapper tabConfig={TRAINER_TAB_CONFIG} imagePosition={'left'} staticImage={'/trainer/join-3.jpg'} />;
};
