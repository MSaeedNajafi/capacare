import { BsImage } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

// TODO:AP - Find a way to display the description of the hero section in the Sanity Studio.
export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Sections',
  type: 'document',
  description:
    'Use this functionality to create various hero sections for the website. The sections created here can be used on pages where a hero section is applicable.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description:
        'This title will not be displayed on the website. It is for you to name this hero section with something identifiable, so it is easy to find when you are configuring a hero section on a page.',
    }),
    defineField({
      name: 'heroSectionSlides',
      type: 'array',
      title: 'Hero Section Slides',
      description:
        'Configure the slides for the hero section. You can add as many slides as you need with a minimum of 1. You may sort the list of slides to control the order in which they appear on the website.',
      of: [{ type: 'heroSectionSlide' }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.required().min(1).error('You must have at least one slide configured for the hero section.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'heroSectionSlides',
      media: 'heroSectionSlides',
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
