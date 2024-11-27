import { groq } from 'next-sanity';

export const tabsFragment = groq`
  "tabsData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    tabItems[]->{
      _id,
      _type,
      title,
      imageTitle,
      imageDescription,
      imageMedia
    }
  }
`;
