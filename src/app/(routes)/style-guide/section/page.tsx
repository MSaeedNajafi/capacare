import { Section } from '@/components/section';
import { CustomSectionColor } from '@/lib/utils/design-tokens/design-tokens';

const random = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since
the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of
Lorem Ipsum.`;

export default function Page() {
  return (
    <div>
      <Section
        backgroundColor={CustomSectionColor.Warning}
        sectionTitle={'Title For This warning Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section sectionTitle={'Title For First Section'} sectionTitleVariant={'h1'} sectionSubtitle="This is the subTitle">
        {random}
      </Section>

      <Section
        backgroundColor={CustomSectionColor.Secondary}
        sectionTitle={'Title For This  secondary Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section
        backgroundColor={CustomSectionColor.Danger}
        sectionTitle={'Title For This danger Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section
        backgroundColor={CustomSectionColor.Warning}
        sectionTitle={'Title For This warning Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>
    </div>
  );
}
