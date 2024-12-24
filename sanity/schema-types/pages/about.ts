import { defineField, defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  type: 'document',
  title: 'About',
  description: 'Configure the Aboutpage of the website.',
  // groups: [
  //   { title: 'Page Details', name: 'pageDetailGroup' },
  //   { title: 'Annual Reports Section', name: 'annualReportsGroup' },
  // ],
  fields: [
    defineField({
      name: 'aboutTitle',
      type: 'string',
      title: 'About Page Preview Title',
      description: 'Here comes the title for the About page.',
      validation: (Rule) => Rule.required(),
      // group: 'pageDetailGroup',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      validation: (Rule) => Rule.required(),
      // group: 'pageDetailGroup',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the homepage',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the aboutpage'),
    }),
  ],
  preview: {
    select: {
      title: 'aboutTitle',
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
