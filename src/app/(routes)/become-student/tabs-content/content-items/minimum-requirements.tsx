import { ContentCard, DefaultList, GradientWrapper, IconItem } from '@/components/tabs/content';
import { MdChat, MdDataUsage, MdGroups, MdBusinessCenter } from 'react-icons/md';
import { Text } from '@/components/common/text';

export const REQUIREMENTS = [
  'Medical Degree or completed CHO education with a minimum of 2 years working experience',
  'Motivated to practice surgery in a District Hospital',
  'Proficiency in Krio and/or Themne',
  'Proficiency in oral and written English.',
];

export const FURTHERMORE_ITEMS = [
  {
    content: 'Excellent communication skills and organizational talent',
    icon: MdChat,
  },
  {
    content: 'Motivated and willing to participate in ongoing data collection',
    icon: MdDataUsage,
  },
  {
    content: 'Ability to preform as a part of a multi-disciplinary health team',
    icon: MdGroups,
  },
  {
    content: 'Government workers will be requested to apply for study leave from MOHS',
    icon: MdBusinessCenter,
  },
] as const;

const WHAT_WE_EXPECT_FOOTER_TITLE = 'Furthermore:';

export const Furthermore = () => {
  return (
    <div className="space-y-4">
      {FURTHERMORE_ITEMS.map((item, index) => (
        <IconItem key={index} icon={item.icon} content={item.content} small />
      ))}
    </div>
  );
};

export const MinimumRequirements = () => {
  const content = (
    <>
      <DefaultList items={REQUIREMENTS} />

      <GradientWrapper>
        <Text variant="h6" className="mb-4 border-b border-gray-200 pb-2">
          {WHAT_WE_EXPECT_FOOTER_TITLE}
        </Text>
        <Furthermore />
      </GradientWrapper>
    </>
  );

  return <ContentCard customContent={content} />;
};
