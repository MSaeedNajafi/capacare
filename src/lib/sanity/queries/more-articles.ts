import { groq } from 'next-sanity';

export const moreArticles = groq`
  *[_type == "newsArticle" && !(_id in $excludeIds)] | order(publishedAt desc) [$start...$end] {
    'id': _id,
    title,
    subtitle,
    description,
    publishedAt,
    slug {
      current
    },
    "featuredImage": featuredImage {
      "asset": image,
      "alt": alt,
      "caption": caption
    }
  }
`;

export const totalArticlesCount = groq`
  count(*[_type == "newsArticle" && !(_id in $excludeIds)])
`;
