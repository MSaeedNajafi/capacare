import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

export async function generateStaticParams() {
  const params = await client.fetch(groq`
    *[_type == "newsArticle"]{slug}
  `);

  const mappedParams = params.map(({ slug }: { slug: Record<string, string> }) => ({ slug: slug?.current }));
  return mappedParams;
}

type PageProps = {
  params: {
    slug: string;
  };
};

export default async function Page({ params }: PageProps) {
  const QUERY = groq`
      *[_type == 'newsArticle' && slug.current == ${params.slug}][0] {
        ...
      }
    `;
  const article = await client.fetch(QUERY, params);
  console.log('article :', article);

  // TODO: Article content rendering needs to be handled here.
  return <div>Article title: {article.title}</div>;
}
