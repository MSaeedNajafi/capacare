import React from 'react';
import { Card } from '@nextui-org/react';
import { MdFlightTakeoff, MdHome, MdMedicalServices, MdDescription, MdSchool, MdHealthAndSafety, MdBadge, MdPerson } from 'react-icons/md';
import { IconType } from 'react-icons';
import { COVERED_COSTS, EXPECTATIONS, NEEDED_ROLES, REQUIRED_DOCUMENTS } from '@/app/(routes)/become-trainer/constants';

const WHO_WE_NEED_FOOTER_CONTENT =
  'Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.';

const WHAT_WE_EXPECT_FOOTER_TITLE = 'Required Documents:';

const WHAT_WE_OFFER_STATIC_ITEMS = ['Stimulating environment with highly motivated students', 'Trainers work in teams of 2 or 3'] as const;

const COSTS_SECTION_TITLE = 'Coverage of the following costs:';

interface ListItemProps {
  children: React.ReactNode;
  small?: boolean;
}

interface IconItemProps {
  icon: IconType;
  content: string;
  small?: boolean;
}

interface CostItemProps {
  icon: IconType;
  title: string;
  description?: string;
}

interface ContentCardProps {
  items?: readonly string[];
  footer?: {
    title?: string;
    items?: readonly string[];
    content?: string;
  };
  customContent?: React.ReactNode;
}

const ListItem = ({ children, small = false }: ListItemProps) => (
  <li className="group flex items-start gap-4 transition-all duration-200">
    <span
      className={`mt-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-red-500 to-red-600 
      ${small ? 'h-2 w-2' : 'h-3 w-3'} 
      shadow-sm transition-all duration-200`}
    />
    <span className="text-gray-700 group-hover:text-gray-900">{children}</span>
  </li>
);

const IconItem = ({ icon: Icon, content, small = false }: IconItemProps) => (
  <div className="group flex items-center gap-4 transition-all duration-200">
    <div className="flex-shrink-0">
      <div
        className={`
        rounded-lg bg-gradient-to-br from-red-50 to-red-100 
        transition-colors duration-300 
        group-hover:from-red-100 group-hover:to-red-200
        ${small ? 'p-1.5' : 'p-3'}
      `}
      >
        <Icon className={`${small ? 'h-4 w-4' : 'h-6 w-6'} text-red-600`} />
      </div>
    </div>
    <span className="text-gray-700 group-hover:text-gray-900">{content}</span>
  </div>
);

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
      <h3 className="mb-6 border-b border-gray-100 pb-3 text-lg font-semibold text-gray-900">{COSTS_SECTION_TITLE}</h3>
      <div className="space-y-2">
        {costs.map((cost, index) => (
          <CostItem key={index} icon={cost.icon} title={cost.title} description={cost.description} />
        ))}
      </div>
    </div>
  );
};

const RequiredDocuments = () => {
  const documentIcons = {
    CV: MdDescription,
    'Copy of Medical degree': MdSchool,
    'Copy of Medical license': MdHealthAndSafety,
    'Copy of passport': MdBadge,
    'Portrait photo': MdPerson,
  };

  return (
    <div className="space-y-4">
      {REQUIRED_DOCUMENTS.map((doc, index) => (
        <IconItem key={index} icon={documentIcons[doc as keyof typeof documentIcons] || MdDescription} content={doc} small />
      ))}
    </div>
  );
};

const ContentCard = ({ items = [], footer, customContent }: ContentCardProps) => (
  <Card className="group border border-neutral-200/80 bg-white p-8 shadow-md transition-all duration-300">
    <div className="space-y-8">
      {items.length > 0 && (
        <ul className="space-y-5">
          {items.map((item, index) => (
            <ListItem key={index}>{item}</ListItem>
          ))}
        </ul>
      )}

      {customContent}

      {footer && (
        <div className="rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6 shadow-inner">
          {footer.title && <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-gray-900">{footer.title}</h3>}
          {footer.content && <p className="leading-relaxed text-gray-700">{footer.content}</p>}
          {footer.items && <RequiredDocuments />}
        </div>
      )}
    </div>
  </Card>
);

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

export const WhoWeNeedContent = () => (
  <ContentCard
    items={NEEDED_ROLES}
    footer={{
      content: WHO_WE_NEED_FOOTER_CONTENT,
    }}
  />
);

export const WhatWeExpectContent = () => (
  <ContentCard
    items={EXPECTATIONS}
    footer={{
      title: WHAT_WE_EXPECT_FOOTER_TITLE,
      items: REQUIRED_DOCUMENTS,
    }}
  />
);

export default ContentCard;
