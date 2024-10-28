import { ContentCard, ListItem } from '@/components/tabs/content';
import { MdFlightTakeoff, MdHome, MdMedicalServices } from 'react-icons/md';
import React from 'react';
import { IconType } from 'react-icons';

const COSTS_SECTION_TITLE = 'Coverage of the following costs:';
const WHAT_WE_OFFER_STATIC_ITEMS = ['Stimulating environment with highly motivated students', 'Trainers work in teams of 2 or 3'] as const;

export const WhatWeOfferContent = () => (
  <ContentCard
    customContent={
      <div className="space-y-8">
        <ul className="space-y-5">
          {WHAT_WE_OFFER_STATIC_ITEMS.map((item, index) => (
            <ListItem key={index}>{item}</ListItem>
          ))}
        </ul>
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

  const CostItem = ({ icon: Icon, title, description = '' }: CostItemProps) => (
    <div className="group flex items-center gap-4 rounded-lg p-4 transition-all duration-300 hover:bg-gray-50">
      <div className="flex-shrink-0">
        <div className="rounded-xl bg-gradient-to-br from-red-50 to-red-100 p-3 transition-colors duration-300 group-hover:from-red-100 group-hover:to-red-200">
          <Icon className="h-6 w-6 text-red-600" />
        </div>
      </div>
      <div className="flex-grow">
        <h4 className="mb-1 font-medium text-gray-900">{title}</h4>
        {description && <p className="text-sm text-gray-600">{description}</p>}
      </div>
    </div>
  );

  return (
    <div className="rounded-xl bg-white">
      <h3 className="mb-6 border-b border-gray-100 pb-3 text-lg font-semibold text-gray-900">{COSTS_SECTION_TITLE}</h3>
      <div className="space-y-2">
        {costs.map((cost, index) => (
          <CostItem key={index} icon={cost.icon} title={cost.title} description={cost.description} />
        ))}
      </div>
    </div>
  );
};
