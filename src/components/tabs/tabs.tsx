import React, { Key } from 'react';
import { Tabs, Tab } from '@nextui-org/react';
import { IconType } from 'react-icons';
import { Text } from '@/components/common/text';

export interface TabItem {
  key: string;
  title: string;
  Icon: IconType;
  Content: React.ComponentType;
  image?: string;
}

export interface TabColors {
  primary: string;
  primaryLight: string;
  primaryHover: string;
  neutral?: {
    [key: string]: string;
  };
}

interface GenericTabsProps {
  selectedTab: string;
  onTabChange: (key: Key) => void;
  tabs: TabItem[];
  ariaLabel?: string;
  variant?: 'light' | 'solid' | 'underlined' | 'bordered';
  panelHeight?: number;
}

const defaultStyles = {
  base: 'w-full',
  tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-neutral-200',
  cursor: 'w-full bg-primary-500',
  tab: 'max-w-fit px-0 h-12',
  tabContent: 'text-neutral-600 group-data-[selected=true]:text-white group-data-[selected=true]:font-semibold',
  panel: 'pt-8 h-[40rem]',
  content: 'overflow-auto max-h-[37.5rem]',
  tabTitle: {
    container: 'flex items-center gap-2 px-4 text-inherit',
    icon: 'text-lg',
    text: 'font-medium',
  },
};

export const CustomTabs = ({ selectedTab, onTabChange, tabs, ariaLabel = 'Tabs', variant = 'light' }: GenericTabsProps) => {
  return (
    <Tabs aria-label={ariaLabel} variant={variant} selectedKey={selectedTab} onSelectionChange={onTabChange} classNames={defaultStyles}>
      {tabs.map(({ key, title, Icon, Content }) => (
        <Tab
          key={key}
          title={
            <div className={defaultStyles.tabTitle?.container}>
              {Icon && <Icon className={defaultStyles.tabTitle?.icon} />}
              <Text variant="span" className={defaultStyles.tabTitle?.text}>
                {title}
              </Text>
            </div>
          }
        >
          <div className={defaultStyles.content}>
            <Content />
          </div>
        </Tab>
      ))}
    </Tabs>
  );
};
