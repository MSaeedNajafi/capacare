import { groq } from 'next-sanity';

export const galleryFragment = groq`
  "galleryData": @->{
    _id,
    _type,
    title,
    subtitle,
    background,
    galleryItems[]->{
      _id,
      _type,
      imageTitle,
      imageDescription,
      imageMedia
    }
  }
`;
