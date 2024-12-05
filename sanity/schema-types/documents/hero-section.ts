import { defineField, defineType } from 'sanity';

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
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
