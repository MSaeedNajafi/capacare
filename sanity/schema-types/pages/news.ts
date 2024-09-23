import { defineField, defineType } from 'sanity';

export const news = defineType({
  name: 'news',
  type: 'document',
  title: 'News',
  description: 'Configure the news page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'The title of the news page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      description: 'The subtitle of the news page.',
    }),
  ],
});
