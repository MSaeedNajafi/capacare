import { Text } from '@/components/common/text';
import { NewsSection } from '@/components/news/news-section';
import { Section } from '@/components/section';
import { NewsArticle } from '@/lib/common-types/news';
import { getPageContent } from './get-page-content/get-page-content';

export default async function Home() {
  const content = await getPageContent();
  const { news } = content;

  return (
    <div>
      <Text variant="h1">Home Page</Text>

      {/* News section */}
      {news && news.length && (
        <Section
          childrenClassName="flex flex-col items-center"
          sectionTitle="The Latest News"
          sectionTitleVariant="h2"
          sectionSubtitle="Catch up on the latest news"
        >
          <NewsSection newsArticles={news as NewsArticle[]} />
        </Section>
      )}
    </div>
  );
}
