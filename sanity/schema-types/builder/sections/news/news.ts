import { defineField, defineType } from 'sanity';

export const newsSection = defineType({
  name: 'newsSection',
  type: 'document',
  title: 'News section',
  description: 'Configure the news section of the website.',
  groups: [{ title: 'General', name: 'generalGroup' }],
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'News section title',
      group: 'generalGroup',
      description: 'Here comes the title for the News page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      title: 'News section subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the News page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
    },
  },
});
