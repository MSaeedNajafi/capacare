import { groq } from 'next-sanity';

export const informationCardsFragment = groq`
  "informationCardData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    "image": image {
      "asset": image,
      "alt": alt
    },
    informationCards[]->{
      _id,
      _type,
      title,
      "key": key.current,
      icon,
      content,
    }
  }
`;
