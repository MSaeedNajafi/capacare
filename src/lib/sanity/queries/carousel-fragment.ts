import { groq } from 'next-sanity';

export const carouselFragment = groq`
  "carouselData": @->{
    title,
    subtitle,
    background,
    "items": items[]->{ 
      _key,
      _type,
      name,
      location,
      description,
      url,
      "image": image {
        "asset": image,
        "alt": alt
      }
    }
  }
`;
