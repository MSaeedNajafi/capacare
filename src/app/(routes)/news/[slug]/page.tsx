// export async function generateStaticParams() {
//   const posts = await fetch('https://.../posts').then((res) => res.json())

import { client } from '@/lib/sanity/client';
import { groq } from 'next-sanity';

//   return posts.map((post) => ({
//     slug: post.slug,
//   }))
// }

export async function generateStaticParams() {
  const params = await client.fetch(groq`
    *[_type == "newsArticle"]{articleSlug}
  `);

  return params.map(({ articleSlug }: { articleSlug: Record<string, string> }) => ({ articleSlug: articleSlug?.current }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  console.log('params from page :', params);
  const article = await client.fetch(groq`
    *[_type == "newsArticle" && articleSlug.current == "test-article"][0]{
      ...
    }
  `);

  console.log('article :', article);
  return <div>My Post: {params.slug}</div>;
}
