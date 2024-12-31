import { defineField, defineType } from 'sanity';

export const description = defineType({
  name: 'description',
  title: 'Description',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
});
