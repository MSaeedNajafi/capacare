import { defineField, defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  type: 'document',
  title: 'about',
  description: 'Configure the About page of the website.',
  groups: [{ title: 'General', name: 'generalGroup' }],
  fields: [
    defineField({
      type: 'string',
      name: 'aboutTitle',
      group: 'generalGroup',
      title: 'Here comes the About page title',
      description: 'Here comes the title for the About page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'aboutSubtitle',
      group: 'generalGroup',
      title: 'Here comes the About page subtitle',
      description: 'Here comes the subtitle for the About page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'aboutTitle',
      subtitle: 'aboutSubtitle',
    },
  },
});
