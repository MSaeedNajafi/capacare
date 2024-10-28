'use client';

import { useState, Key } from 'react';
import { ImageTransition } from '@/app/(routes)/become-trainer/transition-image';
import { CustomTabs, TabColors, TabItem } from '@/components/tabs/tabs';
import { MdAssignment, MdCardGiftcard, MdPeople } from 'react-icons/md';
import { WhatWeExpectContent, WhatWeOfferContent, WhoWeNeedContent } from '@/app/(routes)/become-trainer/content';

interface TabsWrapperProps {
  tabConfig?: TabItem[];
  colors?: TabColors;
  initialTab?: string;
}

const DEFAULT_COLORS: TabColors = {
  primary: '#D84A4A',
  primaryLight: '#D84A4A/10',
  primaryHover: '#D84A4A/80',
  neutral: {
    200: 'neutral-200',
    600: 'neutral-600',
  },
};

const DEFAULT_TAB_CONFIG = [
  {
    key: 'who-we-need',
    title: 'Who We Need',
    Icon: MdPeople,
    Content: WhoWeNeedContent,
    image: '/join/join-1.jpg',
  },
  {
    key: 'what-we-expect',
    title: 'What We Expect',
    Icon: MdAssignment,
    Content: WhatWeExpectContent,
    image: '/join/join-2.jpg',
  },
  {
    key: 'what-we-offer',
    title: 'What We Offer',
    Icon: MdCardGiftcard,
    Content: WhatWeOfferContent,
    image: '/join/join-3.jpg',
  },
];

export const TabsWrapper = ({ tabConfig = DEFAULT_TAB_CONFIG, colors = DEFAULT_COLORS, initialTab }: TabsWrapperProps) => {
  const [selectedTab, setSelectedTab] = useState(initialTab || tabConfig[0].key);

  const handleTabChange = (key: Key) => {
    setSelectedTab(key.toString());
  };

  const currentTab = tabConfig.find((tab) => tab.key === selectedTab);

  if (!currentTab) {
    return null;
  }

  return (
    <div>
      <ImageTransition currentImageUrl={currentTab.image} />
      <CustomTabs selectedTab={selectedTab} onTabChange={handleTabChange} tabs={tabConfig} ariaLabel="Trainer Information" colors={colors} />
    </div>
  );
};
