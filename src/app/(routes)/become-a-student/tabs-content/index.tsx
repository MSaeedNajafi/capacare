'use client';

import { MdAssignment, MdCardGiftcard, MdPeople } from 'react-icons/md';
import { TabsWrapper } from '@/components/tabs';
import { MinimumRequirements } from './content-items/minimum-requirements';
import { Program } from './content-items/program';
import { WhatWeOffer } from './content-items/what-we-offer';

const STUDENT_TABS_CONFIG = [
  {
    key: 'program',
    title: 'Program',
    Icon: MdAssignment,
    Content: Program,
    image: '/student/student-2.jpg',
  },
  {
    key: 'minimum-requirements',
    title: 'Minimum requirements',
    Icon: MdPeople,
    Content: MinimumRequirements,
    image: '/student/student-4.jpg',
  },
  {
    key: 'what-we-offer',
    title: 'What We Offer',
    Icon: MdCardGiftcard,
    Content: WhatWeOffer,
    image: '/student/student-3.jpg',
  },
];

export const TabsContent = () => {
  return <TabsWrapper tabConfig={STUDENT_TABS_CONFIG} imagePosition={'right'} />;
};
