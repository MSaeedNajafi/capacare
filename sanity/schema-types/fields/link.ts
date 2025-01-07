import { defineField, defineType } from 'sanity';

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Link Name',
      type: 'string',
      description: 'The display name of the link.',
      validation: (Rule) => Rule.required().error('Link name is required.'),
    }),
    defineField({
      name: 'href',
      title: 'Link URL or Path',
      type: 'string',
      description: 'The URL the link points to, can be a full URL or a relative path.',
      validation: (Rule) => Rule.required().error('A valid URL or path is required.'),
    }),
  ],
});
