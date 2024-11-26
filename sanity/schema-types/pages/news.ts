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
      name: 'title',
      title: 'News Section title',
      group: 'generalGroup',
      description: 'Here comes the title for the News page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      title: 'News Section Subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the News page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the homepage',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the homepage'),
    }),
  ],
  preview: {
    select: {
      title: 'newsTitle',
      subtitle: 'newsSubtitle',
      pageBuilder: 'pageBuilder.title',
    },
    prepare({ title, pageBuilder }) {
      return {
        title,
        subtitle: pageBuilder ? `Using page builder: ${pageBuilder}` : 'No page builder selected',
      };
    },
  },
});
