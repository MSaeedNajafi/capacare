import { ContentCard } from '@/components/tabs/content';
import { EXPECTATIONS, REQUIRED_DOCUMENTS } from '@/app/(routes)/become-trainer/constants';
import React from 'react';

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
