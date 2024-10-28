'use client';

import { useState, Key } from 'react';
import { ImageTransition } from 'src/components/tabs/transition-image';
import { CustomTabs, TabColors, TabItem } from '@/components/tabs/tabs';

interface TabsWrapperProps {
  tabConfig: TabItem[];
  colors?: TabColors;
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

export const TabsWrapper = ({ tabConfig, colors = DEFAULT_COLORS }: TabsWrapperProps) => {
  const [selectedTab, setSelectedTab] = useState(tabConfig[0].key);

  const handleTabChange = (key: Key) => {
    setSelectedTab(key.toString());
  };

  return (
    <div>
      <ImageTransition currentImageUrl={tabConfig[0].image} />
      <CustomTabs selectedTab={selectedTab} onTabChange={handleTabChange} tabs={tabConfig} ariaLabel="Trainer Information" colors={colors} />
    </div>
  );
};
