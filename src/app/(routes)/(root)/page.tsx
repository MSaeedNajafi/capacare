import { Text } from '@/components/common/text';
import { NewsCard } from '@/components/news-card';
import { Section } from '@/components/section';

export default function Home() {
  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Text variant="h2" className="mt-12">
        Under Construction
      </Text>

      <Section sectionTitle="The Latest News" sectionTitleVariant="h2" sectionSubtitle="Catch up on the latest news" sectionSubtitleVariant="p">
        <div className="flex h-full gap-4">
          <div className="flex flex-grow basis-3/4 flex-col gap-4">
            <NewsCard orientation="landscape" />
            <NewsCard orientation="landscape" />
          </div>

          <div className="flex h-auto flex-grow basis-1/4 flex-col">
            <NewsCard className="flex-grow" orientation="portrait" />
          </div>
        </div>
      </Section>
    </div>
  );
}
