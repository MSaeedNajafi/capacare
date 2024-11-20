import { groq } from 'next-sanity';

export const newsFragment = groq`
  "newsData": @->{ 
    title,
    "slides": heroSlides[]->{ 
      _key,
      _type,
      title,
      toptitle,
      maintitle,
      subtitle,
      "ctas": ctas[]{
        _key,
        label,
        href,
        buttonType
      },
      "image": image {
        "asset": image,
        "alt": alt
      }
    }
  }
`;
