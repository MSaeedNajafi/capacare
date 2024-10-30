import { ContentCard, IconItem, GradientWrapper, DefaultList } from '@/components/tabs/content';
import { MdBadge, MdDescription, MdPerson } from 'react-icons/md';
import { Text } from '@/components/common/text';

export const EXPECTATIONS = [
  'Availability in Sierra Leone for at least 3 weeks',
  'Affinity with training, teaching and working in a different culture',
  'Ability to prepare theoretical classes',
  'Flexibility as things might need to be adjusted',
  'Valid travel insurance for the period in Sierra Leone',
];

export const REQUIRED_DOCUMENTS_ITEMS = [
  {
    content: 'Passport photographs (x3)',
    icon: MdPerson,
  },
  {
    content: 'Certified copies of all certificates (x3)',
    icon: MdBadge,
  },
  {
    content: 'Copy of CV (x3)',
    icon: MdDescription,
  },
] as const;

export const RequiredDocuments = () => {
  return (
    <div className="space-y-4">
      {REQUIRED_DOCUMENTS_ITEMS.map((item, index) => (
        <IconItem key={index} icon={item.icon} content={item.content} small />
      ))}
    </div>
  );
};

const WHAT_WE_EXPECT_FOOTER_TITLE = 'Required Documents:';

export const WhatWeExpectContent = () => {
  const content = (
    <>
      <DefaultList items={EXPECTATIONS} />

      <GradientWrapper>
        <Text variant="h6" className="mb-4 border-b border-gray-200 pb-2">
          {WHAT_WE_EXPECT_FOOTER_TITLE}
        </Text>
        <RequiredDocuments />
      </GradientWrapper>
    </>
  );

  return <ContentCard customContent={content} />;
};

export default WhatWeExpectContent;
