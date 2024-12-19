import { defineField, defineType } from 'sanity';

export const carousel = defineType({
  name: 'carousel',
  title: 'Carousel',
  type: 'document',
  description:
    'Use this functionality to create various carousel sections for the website. The sections created here can be used on pages where a carousel section is applicable.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Carousel Items', name: 'carouselItemsGroup' },
  ],
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      group: 'generalGroup',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'generalGroup',
      description: 'This text will be displayed as the main title of the carousel section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'generalGroup',
      description: 'This text will be displayed as the subtitle of the carousel section.',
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
      name: 'items',
      type: 'array',
      title: 'Carousel items',
      group: 'carouselItemsGroup',
      description:
        'Configure the items for the carousel section. You can add as many items as you need with a minimum of 1. You may sort the list of items to control the order in which they appear on the website.',
      of: [{ type: 'reference', to: [{ type: 'carouselItem' }] }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.unique().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'items',
      media: 'items',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle[0]?.title,
        media: media[0]?.carouselImage?.image,
      };
    },
  },
});
