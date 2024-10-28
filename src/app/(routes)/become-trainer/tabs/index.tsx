import { Key } from 'react';
import { Tabs, Tab } from '@nextui-org/react';
import { MdPeople, MdAssignment, MdCardGiftcard } from 'react-icons/md';
import { WhoWeNeedContent, WhatWeExpectContent, WhatWeOfferContent } from '@/app/(routes)/become-trainer/content';

interface JoinTabsProps {
  selectedTab: string;
  onTabChange: (key: Key) => void;
}

const CONSTANTS = {
  COLORS: {
    PRIMARY: '#D84A4A',
    PRIMARY_LIGHT: '#D84A4A/10',
    PRIMARY_HOVER: '#D84A4A/80',
    NEUTRAL: {
      200: 'neutral-200',
      600: 'neutral-600',
    },
  },
  TABS: {
    ARIA_LABEL: 'Trainer Information',
    VARIANT: 'light' as const,
    KEYS: {
      WHO_WE_NEED: 'who-we-need',
      WHAT_WE_EXPECT: 'what-we-expect',
      WHAT_WE_OFFER: 'what-we-offer',
    },
    TITLES: {
      WHO_WE_NEED: 'Who We Need',
      WHAT_WE_EXPECT: 'What We Expect',
      WHAT_WE_OFFER: 'What We Offer',
    },
  },
  CLASSES: {
    TABS: {
      base: 'w-full',
      tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-neutral-200',
      cursor: 'w-full bg-[#D84A4A]/10',
      tab: 'max-w-fit px-0 h-12',
      tabContent:
        'text-neutral-600 group-data-[selected=true]:text-[#D84A4A] group-data-[selected=true]:font-semibold group-data-[hover=true]:text-[#D84A4A]/80',
      panel: 'pt-8',
    },
    TAB_TITLE: {
      CONTAINER: 'flex items-center gap-2 px-4 text-inherit',
      ICON: 'text-lg',
      TEXT: 'font-medium',
    },
  },
};

const TAB_CONFIG = [
  {
    key: CONSTANTS.TABS.KEYS.WHO_WE_NEED,
    title: CONSTANTS.TABS.TITLES.WHO_WE_NEED,
    Icon: MdPeople,
    Content: WhoWeNeedContent,
  },
  {
    key: CONSTANTS.TABS.KEYS.WHAT_WE_EXPECT,
    title: CONSTANTS.TABS.TITLES.WHAT_WE_EXPECT,
    Icon: MdAssignment,
    Content: WhatWeExpectContent,
  },
  {
    key: CONSTANTS.TABS.KEYS.WHAT_WE_OFFER,
    title: CONSTANTS.TABS.TITLES.WHAT_WE_OFFER,
    Icon: MdCardGiftcard,
    Content: WhatWeOfferContent,
  },
];

export const JoinTabs = ({ selectedTab, onTabChange }: JoinTabsProps) => (
  <Tabs
    aria-label={CONSTANTS.TABS.ARIA_LABEL}
    variant={CONSTANTS.TABS.VARIANT}
    selectedKey={selectedTab}
    onSelectionChange={onTabChange}
    classNames={CONSTANTS.CLASSES.TABS}
  >
    {TAB_CONFIG.map(({ key, title, Icon, Content }) => (
      <Tab
        key={key}
        title={
          <div className={CONSTANTS.CLASSES.TAB_TITLE.CONTAINER}>
            <Icon className={CONSTANTS.CLASSES.TAB_TITLE.ICON} />
            <span className={CONSTANTS.CLASSES.TAB_TITLE.TEXT}>{title}</span>
          </div>
        }
      >
        <Content />
      </Tab>
    ))}
  </Tabs>
);
