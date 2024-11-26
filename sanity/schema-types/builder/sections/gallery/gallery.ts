import { defineField, defineType } from 'sanity';

export const gallery = defineType({
  name: 'gallery',
  type: 'document',
  title: 'Gallery Section',
  description: 'Configure the gallery section of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Gallery Items', name: 'galleryItemsGroup' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'galleryTitle',
      group: 'generalGroup',
      title: 'Gallery Section title',
      description: 'Here comes the title for the Gallery Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'gallerySubtitle',
      group: 'generalGroup',
      title: 'Gallery Section Subtitle',
      description: 'Here comes the subtitle for the Gallery Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'background',
      type: 'string',
      title: 'Background',
      group: 'generalGroup',
      description: 'Select the background color theme for this carousel section.',
      initialValue: 'background',
      options: {
        list: [
          { title: 'White', value: 'background' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'galleryItems',
      type: 'array',
      title: 'Gallery Items',
      group: 'galleryItemsGroup',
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
