import { Button } from '@/components/common/button';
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

      {/* News section */}
      <Section
        childrenClassName="flex flex-col items-center"
        sectionTitle="The Latest News"
        sectionTitleVariant="h2"
        sectionSubtitle="Catch up on the latest news"
        sectionSubtitleVariant="p"
      >
        <div className="flex h-full gap-6">
          <div className="hidden flex-grow basis-[70%] flex-col gap-6 sm:flex">
            <NewsCard className="basis-1/2" orientation="landscape" />
            <NewsCard className="basis-1/2" orientation="landscape" />
          </div>

          <div className="flex h-auto flex-grow basis-[30%] flex-col gap-6 sm:hidden lg:flex">
            <NewsCard className="flex-grow" orientation="portrait" />
            <NewsCard className="flex-grow lg:hidden" orientation="portrait" />
          </div>
        </div>

        <Button isLinkButton href="/news" className="mt-24 w-fit" color="success">
          See more
        </Button>
      </Section>
    </div>
  );
}
