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

const WHO_WE_NEED_FOOTER_CONTENT =
  'Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.';

export const WhoWeNeedContent = () => {
  const content = (
    <>
      <Text variant="p">
        CapaCare is always looking for new volunteer trainers for our surgical training program in Sierra Leone. There is a need for:
      </Text>

      <DefaultList items={NEEDED_ROLES} />

      <GradientWrapper>
        <p className="leading-relaxed text-gray-700">{WHO_WE_NEED_FOOTER_CONTENT}</p>
      </GradientWrapper>
    </>
  );

  return <ContentCard customContent={content} />;
};

export default WhoWeNeedContent;
