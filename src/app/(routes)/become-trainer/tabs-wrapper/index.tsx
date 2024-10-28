'use client';

import { useState, Key } from 'react';
import { ImageTransition } from '@/app/(routes)/become-trainer/transition-image';
import { JoinTabs } from '../tabs';
import { TAB_IMAGES } from '../constants';

export const TabsWrapper = () => {
  const [selectedTab, setSelectedTab] = useState('who-we-need');

  const handleTabChange = (key: Key) => {
    setSelectedTab(key.toString());
  };

  return (
    <div>
      <ImageTransition currentImageUrl={TAB_IMAGES[selectedTab as keyof typeof TAB_IMAGES]} />
      <JoinTabs selectedTab={selectedTab} onTabChange={handleTabChange} />
    </div>
  );
};
