import { defineField, defineType } from 'sanity';

export const carousel = defineType({
  name: 'carousel',
  title: 'Carousel',
  type: 'document',
  description:
    'Use this functionality to create various carousel sections for the website. The sections created here can be used on pages where a carousel section is applicable.',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'This text is not shown on the website. It is only used to make the section recognisable here in the Content manager.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'This text will be displayed as the main title of the carousel section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      description: 'This text will be displayed as the subtitle of the carousel section.',
    }),
    defineField({
      name: 'items',
      type: 'array',
      title: 'Carousel items',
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
