import { Key, ReactNode } from 'react';
import { Tabs, Tab } from '@nextui-org/react';
import { IconType } from 'react-icons';

interface TabItem {
  key: string;
  title: string;
  Icon?: IconType;
  Content: () => ReactNode;
}

interface TabColors {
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
}

const defaultColors: TabColors = {
  primary: '#D84A4A',
  primaryLight: '#D84A4A/10',
  primaryHover: '#D84A4A/80',
  neutral: {
    200: 'neutral-200',
    600: 'neutral-600',
  },
};

const defaultStyles: TabStyles = {
  base: 'w-full',
  tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-neutral-200',
  cursor: 'w-full bg-[#D84A4A]/10',
  tab: 'max-w-fit px-0 h-12',
  tabContent:
    'text-neutral-600 group-data-[selected=true]:text-[#D84A4A] group-data-[selected=true]:font-semibold group-data-[hover=true]:text-[#D84A4A]/80',
  panel: 'pt-8',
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
  colors = defaultColors,
  styles = defaultStyles,
}: GenericTabsProps) => {
  const mergedStyles = {
    ...defaultStyles,
    ...styles,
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
              <span className={mergedStyles.tabTitle?.text}>{title}</span>
            </div>
          }
        >
          <Content />
        </Tab>
      ))}
    </Tabs>
  );
};
