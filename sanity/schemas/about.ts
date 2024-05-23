import { defineField, defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  type: 'document',
  title: 'About',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      validation: (Rule) => Rule.required(),
    }),
  ],
});
