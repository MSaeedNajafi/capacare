import { defineField, defineType } from 'sanity';

export const news = defineType({
  name: 'news',
  type: 'document',
  title: 'News',
  description: 'Configure the news page of the website.',
  groups: [{ title: 'General', name: 'generalGroup' }],
  fields: [
    defineField({
      type: 'string',
      name: 'newsTitle',
      title: 'News Section title',
      group: 'generalGroup',
      description: 'Here comes the title for the News page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'newsSubtitle',
      title: 'News Section Subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the News page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'newsTitle',
      subtitle: 'newsSubtitle',
    },
  },
});
