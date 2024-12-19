import { defineType, defineField } from 'sanity';

export const form = defineType({
  name: 'form',
  title: 'Form',
  type: 'document',
  description: 'Create a form element that can be used in any form section.',
  fields: [
    defineField({
      name: 'title',
      title: 'Form Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fields',
      title: 'Form Fields',
      type: 'array',
      of: [{ type: 'formField' }],
    }),
    defineField({
      name: 'submitButtonText',
      title: 'Submit Button Text',
      type: 'string',
      initialValue: 'Submit',
      validation: (Rule) => Rule.required(),
    }),
  ],
});
