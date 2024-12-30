import { groq } from 'next-sanity';

export const article = groq`
    *[_type == "newsArticle" && slug.current == $slug][0] {
      'id': _id,
      title,
      subtitle,
      description,
      publishedAt,
      "featuredImage": featuredImage {
        "asset": image,
        "alt": alt,
        "caption": caption
      },
      portableTextEditor,
      authorName,
      "authorAvatar": authorAvatar {
        "asset": asset,
      },
    }
`;
