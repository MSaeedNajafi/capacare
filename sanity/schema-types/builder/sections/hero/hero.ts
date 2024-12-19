import { defineField, defineType } from 'sanity';

export const hero = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Hero Slides', name: 'heroSlidesGroup' },
  ],
  description:
    'Use this functionality to create various hero sections for the website. The sections created here can be used on pages where a hero section is applicable.',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      group: 'generalGroup',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      group: 'generalGroup',
      title: 'Title',
      description:
        'This title will not be displayed on the website. It is for you to name this hero section with something identifiable, so it is easy to find when you are configuring a hero section on a page.',
    }),
    defineField({
      name: 'heroSlides',
      type: 'array',
      group: 'heroSlidesGroup',
      title: 'Hero Slides',
      description:
        'Configure the slides for the hero section. You can add as many slides as you need with a minimum of 1. You may sort the list of slides to control the order in which they appear on the website.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'heroSlide' }],
        },
      ],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.required().min(1).error('You must have at least one slide configured for the hero section.'),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'heroSlides',
      media: 'heroSlides',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle[0]?.title,
        media: media[0]?.heroImage?.image,
      };
    },
  },
});
