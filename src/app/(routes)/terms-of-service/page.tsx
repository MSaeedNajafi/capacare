import { frontendClient } from '@/lib/sanity/frontend-client';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { groq } from 'next-sanity';
import { Text } from '@/components/common/text';
import { Metadata } from 'next';

const TERMS_OF_SERVICE_QUERY = groq`
  *[_type == "terms-of-service"][0] {
    title,
    portableTextEditor
  }
`;

export const metadata: Metadata = {
  title: 'Capacare | Terms of Service',
  description: "Review Capacare's terms of service, user agreements, legal obligations, and guidelines for using our platform and services.",
};

export default async function PrivacyPolicy() {
  const content = await frontendClient.fetch(TERMS_OF_SERVICE_QUERY);

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-16">
      <Text variant="h1">Terms of Service</Text>

      <div className="prose prose-lg dark:prose-invert mx-auto mt-12">
        {content.portableTextEditor && <PortableTextRenderer value={content.portableTextEditor} />}
      </div>
    </article>
  );
}
