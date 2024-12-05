import { groq } from 'next-sanity';

export const tabsFragment = groq`
  "tabsData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    "image": image {
      "asset": image,
      "alt": alt
    },
    tabItems[]->{
      _id,
      _type,
      title,
      "key": key.current,
      icon,
      content,
      "image": image {
        "asset": image,
        "alt": alt
      }
    }
  }
`;
