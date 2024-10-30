import React from 'react';
import { ContentCard, DefaultList, GradientWrapper } from '@/components/tabs/content';
import { Text } from '@/components/common/text';

export const NEEDED_ROLES = [
  'Surgeons/obstetricians/orthopedic surgeons',
  'OT nurses',
  'Midwives',
  'Anesthetists',
  'Gynecologists/oncologists',
] as const;

const PRELUDE = 'CapaCare is always looking for new volunteer trainers for our surgical training program in Sierra Leone. There is a need for:';

const WHO_WE_NEED_FOOTER_CONTENT =
  'Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.';

export const WhoWeNeedContent = () => {
  const content = (
    <>
      <Text variant="p">{PRELUDE}</Text>

      <DefaultList items={NEEDED_ROLES} />

      <GradientWrapper>
        <Text variant="p">{WHO_WE_NEED_FOOTER_CONTENT}</Text>
      </GradientWrapper>
    </>
  );

  return <ContentCard customContent={content} />;
};

export default WhoWeNeedContent;
