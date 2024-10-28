'use client';

import { useState, Key } from 'react';
import { MdPeople, MdAssignment, MdCardGiftcard } from 'react-icons/md';
import { ImageTransition } from '@/app/(routes)/become-trainer/transition-image';
import { CustomTabs } from '@/components/tabs/tabs';
import { WhoWeNeedContent, WhatWeExpectContent, WhatWeOfferContent } from '@/app/(routes)/become-trainer/content';
import { TAB_IMAGES } from '../constants';

const TAB_CONFIG = [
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

const CUSTOM_COLORS = {
  primary: '#D84A4A',
  primaryLight: '#D84A4A/10',
  primaryHover: '#D84A4A/80',
  neutral: {
    200: 'neutral-200',
    600: 'neutral-600',
  },
};

export const TabsWrapper = () => {
  const [selectedTab, setSelectedTab] = useState('who-we-need');

  const handleTabChange = (key: Key) => {
    setSelectedTab(key.toString());
  };

  return (
    <>
      <ImageTransition currentImageUrl={TAB_IMAGES[selectedTab as keyof typeof TAB_IMAGES]} />
      <CustomTabs selectedTab={selectedTab} onTabChange={handleTabChange} tabs={TAB_CONFIG} ariaLabel="Trainer Information" colors={CUSTOM_COLORS} />
    </>
  );
};
