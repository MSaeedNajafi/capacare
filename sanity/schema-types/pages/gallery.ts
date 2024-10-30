import { defineField, defineType } from 'sanity';

export const gallery = defineType({
  name: 'gallery',
  type: 'document',
  title: 'GalleryPage',
  description: 'Configure the gallery page of the website.',
  fields: [
    defineField({
      type: 'string',
      name: 'galleryTitle',
      title: 'Gallery Section title',
      description: 'Here comes the title for the Gallery Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'gallerySubtitle',
      title: 'Gallery Section Subtitle',
      description: 'Here comes the subtitle for the Gallery Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'galleryItems',
      type: 'array',
      title: 'Gallery Items',
      description: 'Select multiple gallery items from your pre-configured gallery items to display on the gallery page.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'galleryItem' }],
        },
      ],
    }),
  ],
});
