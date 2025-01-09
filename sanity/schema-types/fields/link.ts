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
      description: 'The text that will be displayed for the link. This is typically the clickable label that users will see.',
      validation: (Rule) => Rule.required().error('Link name is required.'),
    }),
    defineField({
      name: 'href',
      title: 'Link URL or Path',
      type: 'string',
      description:
        'The URL the link points to. This can either be a full URL (e.g., https://www.google.com) or a relative path (e.g., /terms-of-service).',
      validation: (Rule) => Rule.required().error('A valid URL or path is required.'),
    }),
  ],
});
