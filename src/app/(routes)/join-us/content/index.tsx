import { Card } from '@nextui-org/react';
import { COVERED_COSTS, EXPECTATIONS, NEEDED_ROLES, REQUIRED_DOCUMENTS } from '@/app/(routes)/join-us/constants';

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

// Todo: Content layout should be dynamically configurable from sanity.
export const WhoWeNeedContent = () => (
  <Card className="border border-neutral-200 bg-white p-6 shadow-sm">
    <div className="space-y-6">
      <ul className="space-y-4 text-gray-600">
        {NEEDED_ROLES.map((item, index) => (
          <ListItem key={index}>{item}</ListItem>
        ))}
      </ul>

      <div className="rounded-lg bg-gray-50 p-6">
        <p className="text-gray-600">
          Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical
          Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.
        </p>
      </div>
    </div>
  </Card>
);

// Todo: Content layout should be dynamically configurable from sanity.
export const WhatWeExpectContent = () => (
  <Card className="border border-neutral-200 bg-white p-6 shadow-sm">
    <div className="space-y-6">
      <ul className="space-y-4 text-gray-600">
        {EXPECTATIONS.map((item, index) => (
          <ListItem key={index}>{item}</ListItem>
        ))}
      </ul>

      <div className="rounded-lg bg-gray-50 p-6">
        <p className="mb-4 font-semibold text-[#0B1F3A]">Required Documents:</p>
        <ul className="space-y-3 text-sm text-gray-600">
          {REQUIRED_DOCUMENTS.map((item, index) => (
            <ListItem key={index} small>
              {item}
            </ListItem>
          ))}
        </ul>
      </div>
    </div>
  </Card>
);

// Todo: Content layout should be dynamically configurable from sanity.
export const WhatWeOfferContent = () => (
  <Card className="border border-neutral-200 bg-white p-6 shadow-sm">
    <div className="space-y-6">
      <ul className="space-y-4 text-gray-600">
        <ListItem>Stimulating environment with highly motivated students</ListItem>
        <ListItem>Trainers work in teams of 2 or 3</ListItem>
        <ListItem>
          <div>
            <span>Coverage of the following costs:</span>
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
    </div>
  </Card>
);
