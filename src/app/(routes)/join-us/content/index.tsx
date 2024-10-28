import React from 'react';
import { Card } from '@nextui-org/react';
import { COVERED_COSTS, EXPECTATIONS, NEEDED_ROLES, REQUIRED_DOCUMENTS } from '@/app/(routes)/join-us/constants';

const WHO_WE_NEED_FOOTER_CONTENT =
  'Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.';

const WHAT_WE_EXPECT_FOOTER_TITLE = 'Required Documents:';

const WHAT_WE_OFFER_STATIC_ITEMS = ['Stimulating environment with highly motivated students', 'Trainers work in teams of 2 or 3'] as const;

const COSTS_SECTION_TITLE = 'Coverage of the following costs:';

interface ListItemProps {
  children: React.ReactNode;
  small?: boolean;
}

const ListItem = ({ children, small = false }: ListItemProps) => (
  <li className="group flex items-start gap-4 transition-all duration-200 hover:translate-x-1">
    <span
      className={`mt-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-red-500 to-red-600 
      ${small ? 'h-2 w-2' : 'h-3 w-3'} 
      shadow-sm transition-all duration-200 group-hover:scale-110`}
    />
    <span className="text-gray-700 group-hover:text-gray-900">{children}</span>
  </li>
);

interface ContentCardProps {
  items?: readonly string[];
  footer?: {
    title?: string;
    items?: readonly string[];
    content?: string;
  };
  customContent?: React.ReactNode;
}

const ContentCard = ({ items = [], footer, customContent }: ContentCardProps) => (
  <Card className="group border border-neutral-200/80 bg-white p-8 shadow-md transition-all duration-300 hover:shadow-lg">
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
          {footer.items && (
            <ul className="mt-4 space-y-3 text-sm">
              {footer.items.map((item, index) => (
                <ListItem key={index} small>
                  {item}
                </ListItem>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  </Card>
);

export const WhatWeOfferContent = () => (
  <ContentCard
    customContent={
      <ul className="space-y-5">
        {WHAT_WE_OFFER_STATIC_ITEMS.map((item, index) => (
          <ListItem key={index}>{item}</ListItem>
        ))}
        <ListItem>
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">{COSTS_SECTION_TITLE}</h3>
            <ul className="space-y-3 pl-4">
              {COVERED_COSTS.map((item, index) => (
                <ListItem key={index} small>
                  {item}
                </ListItem>
              ))}
            </ul>
          </div>
        </ListItem>
      </ul>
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
