'use client';

import { useState, Key } from 'react';
import { ImageTransition } from 'src/components/tabs/transition-image';
import { CustomTabs, TabColors, TabItem } from '@/components/tabs/tabs';

interface TabsWrapperProps {
  tabConfig: TabItem[];
  colors?: TabColors;
  imagePosition?: 'above' | 'right' | 'left';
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

export const TabsWrapper = ({ tabConfig, colors = DEFAULT_COLORS, imagePosition = 'above' }: TabsWrapperProps) => {
  const [selectedTab, setSelectedTab] = useState(tabConfig[0]);

  const handleTabChange = (key: Key) => {
    setSelectedTab(tabConfig.find((t) => t.key === key)!);
  };

  const isHorizontal = imagePosition === 'left' || imagePosition === 'right';

  return (
    <div
      className={`
      ${isHorizontal ? 'flex flex-row items-start gap-8' : 'flex flex-col'}
    `}
    >
      <div
        className={`
        ${isHorizontal ? 'w-1/2' : 'w-full'}
        ${imagePosition === 'right' ? 'order-2' : 'order-1'}
      `}
      >
        <ImageTransition currentImageUrl={selectedTab.image} />
      </div>
      <div
        className={`
        ${isHorizontal ? 'w-1/2' : 'w-full'}
        ${imagePosition === 'left' ? 'order-2' : 'order-1'}
      `}
      >
        <CustomTabs selectedTab={selectedTab.key} onTabChange={handleTabChange} tabs={tabConfig} ariaLabel="Trainer Information" colors={colors} />
      </div>
    </div>
  );
};
