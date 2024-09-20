import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

export async function generateStaticParams() {
  const params = await client.fetch(groq`
    *[_type == "newsArticle"]{articleSlug}
  `);

  return params.map(({ articleSlug }: { articleSlug: Record<string, string> }) => ({ articleSlug: articleSlug?.current }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const article = await client.fetch(groq`
    *[_type == "newsArticle" && articleSlug.current == "test-article"][0]{
      ...
    }
  `);

  // TODO: Article content rendering needs to be handled here.
  return <div>Article title: {article.title}</div>;
}
