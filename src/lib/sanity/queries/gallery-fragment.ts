import { groq } from 'next-sanity';

export const galleryFragment = groq`
  "galleryData": @->{
    _id,
    _type,
    galleryTitle,
    gallerySubtitle,
    galleryItems[]->{
      _id,
      _type,
      imageTitle,
      imageDescription,
      imageMedia
    }
  }
`;
