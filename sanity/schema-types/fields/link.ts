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
      title: 'Link URL',
      type: 'url',
      description: 'The URL the link points to.',
      validation: (Rule) =>
        Rule.required()
          .uri({
            scheme: ['http', 'https', 'mailto', 'tel'],
          })
          .error('A valid URL is required.'),
    }),
  ],
});
