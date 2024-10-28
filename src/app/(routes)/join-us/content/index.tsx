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
  <li className="flex items-start gap-3">
    <span className={`mt-2 h-${small ? '1' : '1.5'} w-${small ? '1' : '1.5'} rounded-full bg-[#D84A4A]/${small ? '40' : '60'}`}></span>
    {children}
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
  <Card className="border border-neutral-200 bg-white p-6 shadow-sm">
    <div className="space-y-6">
      {items.length > 0 && (
        <ul className="space-y-4 text-gray-600">
          {items.map((item, index) => (
            <ListItem key={index}>{item}</ListItem>
          ))}
        </ul>
      )}

      {customContent}

      {footer && (
        <div className="rounded-lg bg-gray-50 p-6">
          {footer.title && <p className="mb-4 font-semibold text-[#0B1F3A]">{footer.title}</p>}
          {footer.content && <p className="text-gray-600">{footer.content}</p>}
          {footer.items && (
            <ul className="space-y-3 text-sm text-gray-600">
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

export const WhatWeOfferContent = () => (
  <ContentCard
    customContent={
      <ul className="space-y-4 text-gray-600">
        {WHAT_WE_OFFER_STATIC_ITEMS.map((item, index) => (
          <ListItem key={index}>{item}</ListItem>
        ))}
        <ListItem>
          <div>
            <span>{COSTS_SECTION_TITLE}</span>
            <ul className="mt-2 space-y-2 pl-4">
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
