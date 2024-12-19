import { groq } from 'next-sanity';

export const newsFragment = groq`
  "newsData": @->{ 
    title,
    subtitle,
    background,
    news[]->{
      'id': _id,
      'publishedDate': _createdAt,
      title,
      description,
      featuredImage{
        'image': image.asset,
        alt
      },
      authorName,
      authorAvatar{
        'image': asset,
      },
      slug {
        current
      },
      portableTextEditor,
    }
  }
`;
