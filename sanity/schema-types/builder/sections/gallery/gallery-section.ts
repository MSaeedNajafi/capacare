import { defineField, defineType } from 'sanity';

export const gallerySection = defineType({
  name: 'gallerySection',
  type: 'document',
  title: 'Gallery Section',
  description: 'Configure the gallery section of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Gallery Items', name: 'galleryItemsGroup' },
  ],
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'title',
      group: 'generalGroup',
      title: 'Gallery Section title',
      description: 'Here comes the title for the Gallery Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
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
  preview: {
    select: {
      title: 'previewTitle',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
