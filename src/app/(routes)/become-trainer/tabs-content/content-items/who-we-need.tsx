import { ContentCard } from '@/components/tabs/content';

export const NEEDED_ROLES = ['Surgeons/obstetricians/orthopedic surgeons', 'OT nurses', 'Midwives', 'Anesthetists', 'Gynecologists/oncologists'];

const WHO_WE_NEED_FOOTER_CONTENT =
  'Your main duties will be giving interactive theoretical classes and hands on training to Community Health Officers and junior Medical Doctors. The curriculum is based on the WHO Integrated Management for Emergency & Essential Surgical Care toolkit.';

export const WhoWeNeedContent = () => (
  <ContentCard
    items={NEEDED_ROLES}
    footer={{
      content: WHO_WE_NEED_FOOTER_CONTENT,
    }}
  />
);
