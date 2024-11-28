'use client';

import { useState, Key, useMemo, useEffect } from 'react';
import { ImageTransition } from 'src/components/tabs/transition-image';
import { CustomTabs, TabColors, TabItem } from '@/components/tabs/tabs';
import Image from 'next/image';
import { StaticImage } from 'src/components/tabs/static-image';

interface TabsWrapperProps {
  tabConfig: TabItem[];
  colors?: TabColors;
  imagePosition?: 'above' | 'right' | 'left';
  className?: string;
  defaultTab?: Key;
  onTabChange?: (key: Key) => void;
  staticImage?: string;
}

export const TabsWrapper = ({ tabConfig, imagePosition = 'right', className = '', defaultTab, onTabChange, staticImage }: TabsWrapperProps) => {
  const [selectedTab, setSelectedTab] = useState(() => tabConfig.find((t) => t.key === defaultTab) || tabConfig[0]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      // 1024px matches the Tailwind 'lg' breakpoint
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();

    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleTabChange = (key: Key) => {
    const newTab = tabConfig.find((t) => t.key === key);
    if (newTab) {
      setSelectedTab(newTab);
      onTabChange?.(key);
    }
  };

  const layoutClasses = useMemo(() => {
    const isHorizontal = imagePosition === 'left' || imagePosition === 'right';

    return {
      container: `
        relative
        flex flex-col gap-6
        lg:gap-8
        ${isHorizontal ? 'lg:flex-row lg:items-stretch' : ''}
        ${className}
      `,
      section: `
        w-full
        ${isHorizontal ? 'lg:w-1/2' : ''}
      `,
      imageWrapper: `
        relative
        h-[300px]
        sm:h-[400px]
        ${isHorizontal ? 'lg:h-full' : ''}
      `,
      imageSection: `
        order-1
        ${imagePosition === 'right' ? 'lg:order-2' : 'lg:order-1'}
      `,
      contentSection: `
        order-2
        ${imagePosition === 'right' ? 'lg:order-1' : 'lg:order-2'}
      `,
    };
  }, [imagePosition, className]);

  return (
    <div className={layoutClasses.container}>
      <div className={`${layoutClasses.section} ${layoutClasses.imageSection}`}>
        <div className={layoutClasses.imageWrapper}>
          {staticImage ? (
            // Render static image if it is provided
            <StaticImage staticImage={staticImage} />
          ) : (
            // Default behavior: dynamic image transitions
            selectedTab.image && <ImageTransition currentImageUrl={selectedTab.image} className="h-full" />
          )}
        </div>
      </div>
      <div className={`${layoutClasses.section} ${layoutClasses.contentSection}`}>
        <CustomTabs
          selectedTab={selectedTab.key}
          onTabChange={handleTabChange}
          tabs={tabConfig}
          ariaLabel="Trainer Information"
          panelHeight={isMobile || imagePosition === 'above' ? 0 : undefined}
        />
      </div>
    </div>
  );
};
