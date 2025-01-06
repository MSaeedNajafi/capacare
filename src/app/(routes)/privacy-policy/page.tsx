import { frontendClient } from '@/lib/sanity/frontend-client';
import { PortableTextRenderer } from '@/components/common/portable-text-renderer';
import { groq } from 'next-sanity';
import { Text } from '@/components/common/text';
import { Metadata } from 'next';

const PRIVACY_POLICY_QUERY = groq`
  *[_type == "privacy-policy"][0] {
    title,
    portableTextEditor
  }
`;

export const metadata: Metadata = {
  title: 'Capacare | Privacy Policy',
  description: 'Learn about how Capacare handles and protects your personal information, data collection practices, and your privacy rights.',
};

export default async function PrivacyPolicy() {
  const content = await frontendClient.fetch(PRIVACY_POLICY_QUERY);

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-16">
      <Text variant="h1">Privacy Policy</Text>

      <div className="prose prose-lg dark:prose-invert mx-auto mt-12">
        {content.portableTextEditor && <PortableTextRenderer value={content.portableTextEditor} />}
      </div>
    </article>
  );
}
