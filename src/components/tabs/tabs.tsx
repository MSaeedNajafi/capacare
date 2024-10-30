import React, { Key } from 'react';
import { Tabs, Tab } from '@nextui-org/react';
import { IconType } from 'react-icons';
import { Text } from '@/components/common/text';

export interface TabItem {
  key: string;
  title: string;
  Icon: IconType;
  Content: React.ComponentType;
  image: string;
}

export interface TabColors {
  primary: string;
  primaryLight: string;
  primaryHover: string;
  neutral?: {
    [key: string]: string;
  };
}

interface TabStyles {
  base?: string;
  tabList?: string;
  cursor?: string;
  tab?: string;
  tabContent?: string;
  panel?: string;
  content?: string;
  tabTitle?: {
    container?: string;
    icon?: string;
    text?: string;
  };
}

interface GenericTabsProps {
  selectedTab: string;
  onTabChange: (key: Key) => void;
  tabs: TabItem[];
  ariaLabel?: string;
  variant?: 'light' | 'solid' | 'underlined' | 'bordered';
  colors?: TabColors;
  styles?: TabStyles;
  panelHeight?: number;
}

const defaultStyles: TabStyles = {
  base: 'w-full',
  tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-neutral-200',
  cursor: 'w-full bg-[#D84A4A]/10',
  tab: 'max-w-fit px-0 h-12',
  tabContent:
    'text-neutral-600 group-data-[selected=true]:text-[#D84A4A] group-data-[selected=true]:font-semibold group-data-[hover=true]:text-[#D84A4A]/80',
  panel: 'pt-8',
  content: 'overflow-auto',
  tabTitle: {
    container: 'flex items-center gap-2 px-4 text-inherit',
    icon: 'text-lg',
    text: 'font-medium',
  },
};

export const CustomTabs = ({
  selectedTab,
  onTabChange,
  tabs,
  ariaLabel = 'Tabs',
  variant = 'light',
  styles = defaultStyles,
  panelHeight = 40,
}: GenericTabsProps) => {
  const mergedStyles = {
    ...defaultStyles,
    ...styles,
    panel: `${defaultStyles.panel}${panelHeight > 0 ? ` h-[${panelHeight}rem]` : ''}`,
    content: `${defaultStyles.content}${panelHeight > 0 ? ` max-h-[${panelHeight - 2}rem]` : ''}`,
    tabTitle: {
      ...defaultStyles.tabTitle,
      ...styles.tabTitle,
    },
  };

  return (
    <Tabs aria-label={ariaLabel} variant={variant} selectedKey={selectedTab} onSelectionChange={onTabChange} classNames={mergedStyles}>
      {tabs.map(({ key, title, Icon, Content }) => (
        <Tab
          key={key}
          title={
            <div className={mergedStyles.tabTitle?.container}>
              {Icon && <Icon className={mergedStyles.tabTitle?.icon} />}
              <Text variant="span" className={mergedStyles.tabTitle?.text}>
                {title}
              </Text>
            </div>
          }
        >
          <div className={mergedStyles.content}>
            <Content />
          </div>
        </Tab>
      ))}
    </Tabs>
  );
};
