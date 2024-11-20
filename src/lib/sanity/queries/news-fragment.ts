import { groq } from 'next-sanity';

export const newsFragment = groq`
  "newsData": @->{ 
    title,
    subtitle,
  }
`;
