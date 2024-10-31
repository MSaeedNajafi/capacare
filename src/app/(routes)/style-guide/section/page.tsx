import { Text } from '@/components/common/text';
import { Section } from '@/components/section';
import { TwoColumnLayout } from '@/components/two-columns-section';
import { SanityImage } from '@/components/sanity-image';
import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';

const random = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since
the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five
centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of
Lorem Ipsum.`;

export default async function Page() {
  const query = groq`*[_type == "homepage"][0]{
    heroSection->{
          // Array projection
          heroSectionSlides[][0]{
            // Object projection
            heroImage{
              'image': image.asset,
                alt
            }
          }
        }
  }`;
  const data = await client.fetch(query);
  const imageAsset = data.heroSection.heroSectionSlides.heroImage.image;
  const imageAlt = data.heroSection.heroSectionSlides.heroImage.alt;

  return (
    <div>
      <Section
        backgroundColor="warning"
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
        backgroundColor="secondary"
        sectionTitle={'Title For This  secondary Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section
        backgroundColor="danger"
        sectionTitle={'Title For This danger Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section
        backgroundColor="warning"
        sectionTitle={'Title For This warning Section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle"
      >
        {random}
      </Section>

      <Section
        backgroundColor="secondary"
        sectionTitle={'Section with two columns sub-section'}
        sectionTitleVariant={'h1'}
        sectionSubtitle="This is the subTitle of the section"
      >
        <TwoColumnLayout
          leftContent={
            <div>
              <Text variant={'h3'}>This is the title of two columns section</Text>
              <Text className="mb-6">{random}</Text>
              <Button color={CustomButtonColor.Success} size="md">
                Read More
              </Button>
            </div>
          }
          rightContent={<SanityImage imageAsset={imageAsset} imageAlt={imageAlt} />}
        />
      </Section>
    </div>
  );
}
