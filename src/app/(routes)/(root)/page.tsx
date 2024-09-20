import { Text } from '@/components/common/text';
import { Section } from '@/components/section';

export default function Home() {
  const random = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since
the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of
Lorem Ipsum.`;
  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Text variant="h2" className="mt-12">
        Under Construction
      </Text>

      <Section sectionTitle={'Title For First Section'} sectionTitleVariant={'h1'} sectionSubtitle="This is the subTitle" sectionSubtitleVariant="p">
        {random}
      </Section>

      <Section
        backGroundColor="secondary"
        sectionTitle={'Title For This  secondary Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
        sectionSubtitleVariant="p"
      >
        {random}
      </Section>

      <Section
        backGroundColor="danger"
        sectionTitle={'Title For This danger Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
        sectionSubtitleVariant="p"
      >
        {random}
      </Section>

      <Section
        backGroundColor="warning"
        sectionTitle={'Title For This warning Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
        sectionSubtitleVariant="p"
      >
        {random}
      </Section>
    </div>
  );
}
