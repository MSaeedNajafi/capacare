'use client';

import { MdAssignment, MdCardGiftcard, MdPeople } from 'react-icons/md';
import { TabsWrapper } from '@/components/tabs';
import { WhatWeOfferContent } from './content-items/what-we-offer';
import { WhoWeNeedContent } from './content-items/who-we-need';
import { WhatWeExpectContent } from './content-items/what-we-expect';

export const TRAINER_TAB_CONFIG = [
  {
    key: 'who-we-need',
    title: 'Who We Need',
    Icon: MdPeople,
    Content: WhoWeNeedContent,
    image: '/trainer/join-1.jpg',
  },
  {
    key: 'what-we-expect',
    title: 'What We Expect',
    Icon: MdAssignment,
    Content: WhatWeExpectContent,
    image: '/trainer/join-2.jpg',
  },
  {
    key: 'what-we-offer',
    title: 'What We Offer',
    Icon: MdCardGiftcard,
    Content: WhatWeOfferContent,
    image: '/trainer/join-3.jpg',
  },
];

export const TrainerTabsContent = () => {
  return <TabsWrapper tabConfig={TRAINER_TAB_CONFIG} imagePosition={'left'} />;
};
