import { groq } from 'next-sanity';

export const heroFragment = groq`
  "heroData": @->{ 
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
