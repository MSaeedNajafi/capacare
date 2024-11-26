import { BsGem } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const galleryItem = defineType({
  name: 'galleryItem',
  type: 'document',
  description: 'Use this functionality to create image shown on gallery page. The gallery images created here can be used on gallery page.',
  icon: BsGem,
  fields: [
    defineField({
      name: 'imageTitle',
      type: 'string',
      title: 'Image Title',
      description: 'The title of the gallery image.',
    }),
    defineField({
      name: 'imageDescription',
      type: 'text',
      title: 'Image Description',
      description: 'A brief description of the image.',
    }),
    defineField({
      name: 'imageMedia',
      type: 'accessibleImage',
      title: 'Image',
      description: 'The image file displayed in gallery.',
    }),
  ],
  preview: {
    select: {
      title: 'imageTitle',
      media: 'imageMedia',
      description: 'imageDescription',
    },
    prepare({ title, media, description }) {
      return {
        title,
        media: media.image,
        description,
      };
    },
  },
});
