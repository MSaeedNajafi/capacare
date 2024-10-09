import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { Text } from '@/components/common/text';
import { getPageContent } from './get-page-content/get-page-content';
import { PortableTextBlock } from '@portabletext/react';

export default async function Home() {
  const content = await getPageContent();
  console.log('content :', content);

  return (
    <div>
      <Text variant="h1">Home Page</Text>
      <Text variant="h2" className="mt-12">
        Under Construction
      </Text>

      <PortableTextRenderer value={content.portableTextTest as PortableTextBlock[]} />
    </div>
  );
}
