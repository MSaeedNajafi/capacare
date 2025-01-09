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
      description:
        'A brief text that provides additional information or context. This can be used for mission statements, disclaimers, or any other relevant content to be displayed in the footer section.',
    }),
  ],
});
