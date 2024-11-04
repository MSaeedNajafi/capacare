import { ContentCard, DefaultList, IconItem } from '@/components/tabs/content';
import { MdFlightTakeoff, MdHome, MdMedicalServices } from 'react-icons/md';
import React from 'react';
import { IconType } from 'react-icons';
import { Text } from '@/components/common/text';

const COSTS_SECTION_TITLE = 'Coverage of the following costs:';
const WHAT_WE_OFFER = ['Stimulating environment with highly motivated students', 'Trainers work in teams of 2 or 3'] as const;

export const WhatWeOfferContent = () => (
  <ContentCard
    customContent={
      <div className="space-y-8">
        <DefaultList items={WHAT_WE_OFFER}></DefaultList>
        <CostsCoverage />
      </div>
    }
  />
);

interface CostItemProps {
  icon: IconType;
  title: string;
  description?: string;
}

const CostsCoverage = () => {
  const costs: CostItemProps[] = [
    {
      icon: MdFlightTakeoff,
      title: 'Transportation',
      description: 'Full coverage of travel to and from training institutions',
    },
    {
      icon: MdHome,
      title: 'Accommodation & Meals',
      description: 'Complete stay and dining arrangements in Masanga',
    },
    {
      icon: MdMedicalServices,
      title: 'Administrative & Medical',
      description: 'Coverage for VISAs, vaccines, and malaria prophylaxis',
    },
  ];

  return (
    <div className="rounded-xl bg-white">
      <Text variant="h5" className="mb-4 border-b border-gray-200 pb-2">
        {COSTS_SECTION_TITLE}
      </Text>
      <div className="space-y-2">
        {costs.map((cost, index) => (
          <IconItem key={index} icon={cost.icon} title={cost.title} description={cost.description} />
        ))}
      </div>
    </div>
  );
};
