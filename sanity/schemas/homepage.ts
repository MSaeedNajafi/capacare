import { defineField, defineType } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  type: 'document',
  title: 'Homepage',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
      validation: (Rule) => Rule.required(),
    }),
  ],
});
