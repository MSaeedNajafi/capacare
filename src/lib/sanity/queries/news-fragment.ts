import { groq } from 'next-sanity';

export const newsFragment = groq`
  "newsData": @->{ 
    title,
    subtitle,
    background,
    showMoreArticles,
    moreArticlesTitle,
    news[]->{
      'id': _id,
      title,
      description,
      publishedAt,
      "featuredImage": featuredImage {
        "asset": image,
        "alt": alt,
        "caption": caption
      },
      authorName,
      "authorAvatar": authorAvatar {
        "asset": asset,
      },
      slug {
        current
      },
      portableTextEditor,
    }
  }
`;
