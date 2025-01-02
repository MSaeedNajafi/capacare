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
  ],
});
