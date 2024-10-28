import { Key } from 'react';
import { Tabs, Tab } from '@nextui-org/react';
import { MdPeople, MdAssignment, MdCardGiftcard } from 'react-icons/md';
import { WhoWeNeedContent, WhatWeExpectContent, WhatWeOfferContent } from '@/app/(routes)/join-us/content';

interface JoinTabsProps {
  selectedTab: string;
  onTabChange: (key: Key) => void;
}

export const JoinTabs = ({ selectedTab, onTabChange }: JoinTabsProps) => (
  <Tabs
    aria-label="Trainer Information"
    variant="light"
    selectedKey={selectedTab}
    onSelectionChange={onTabChange}
    classNames={{
      base: 'w-full',
      tabList: 'gap-6 w-full relative rounded-none p-0 border-b border-neutral-200',
      cursor: 'w-full bg-[#D84A4A]/10',
      tab: 'max-w-fit px-0 h-12',
      tabContent:
        'text-neutral-600 group-data-[selected=true]:text-[#D84A4A] group-data-[selected=true]:font-semibold group-data-[hover=true]:text-[#D84A4A]/80',
      panel: 'pt-8',
    }}
  >
    <Tab
      key="who-we-need"
      title={
        <div className="flex items-center gap-2 px-4 text-inherit">
          <MdPeople className="text-lg" />
          <span className="font-medium">Who We Need</span>
        </div>
      }
    >
      <WhoWeNeedContent />
    </Tab>
    <Tab
      key="what-we-expect"
      title={
        <div className="flex items-center gap-2 px-4 text-inherit">
          <MdAssignment className="text-lg" />
          <span className="font-medium">What We Expect</span>
        </div>
      }
    >
      <WhatWeExpectContent />
    </Tab>
    <Tab
      key="what-we-offer"
      title={
        <div className="flex items-center gap-2 px-4 text-inherit">
          <MdCardGiftcard className="text-lg" />
          <span className="font-medium">What We Offer</span>
        </div>
      }
    >
      <WhatWeOfferContent />
    </Tab>
  </Tabs>
);
