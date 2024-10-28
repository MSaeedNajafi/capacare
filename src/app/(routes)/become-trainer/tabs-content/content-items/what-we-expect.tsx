import { ContentCard } from '@/components/tabs/content';

export const EXPECTATIONS = [
  'Availability in Sierra Leone for at least 3 weeks',
  'Affinity with training, teaching and working in a different culture',
  'Ability to prepare theoretical classes',
  'Flexibility as things might need to be adjusted',
  'Valid travel insurance for the period in Sierra Leone',
];

export const REQUIRED_DOCUMENTS = ['Passport photographs (x3)', 'Certified copies of all certificates (x3)', 'Copy of CV (x3)'] as const;

const WHAT_WE_EXPECT_FOOTER_TITLE = 'Required Documents:';

export const WhatWeExpectContent = () => (
  <ContentCard
    items={EXPECTATIONS}
    footer={{
      title: WHAT_WE_EXPECT_FOOTER_TITLE,
      items: REQUIRED_DOCUMENTS,
    }}
  />
);
