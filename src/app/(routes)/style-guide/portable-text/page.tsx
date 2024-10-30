import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { Section } from '@/components/section';
import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

export default async function Page() {
  const query = groq`*[_type == "homepage"][0]{
    portableTextTest
  }`;

  const data = await client.fetch(query);

  return (
    <Section backgroundColor="secondary">
      <PortableTextRenderer value={data.portableTextTest} />
    </Section>
  );
}
