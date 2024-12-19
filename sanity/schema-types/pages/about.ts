import { defineField, defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  type: 'document',
  title: 'About',
  description: 'Configure the Aboutpage of the website.',
  groups: [
    { title: 'Page Details', name: 'pageDetailGroup' },
    { title: 'Annual Reports Section', name: 'annualReportsGroup' },
  ],
  fields: [
    defineField({
      name: 'aboutTitle',
      type: 'string',
      title: 'About Page Preview Title',
      description: 'Here comes the title for the About page.',
      validation: (Rule) => Rule.required(),
      group: 'pageDetailGroup',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      validation: (Rule) => Rule.required(),
      group: 'pageDetailGroup',
    }),
    defineField({
      name: 'AnnualReportsSectionTitle',
      type: 'string',
      title: 'Annual Reports Section title',
      description: 'Here comes the title for the Annual Reports.',
      validation: (Rule) => Rule.required(),
      group: 'annualReportsGroup',
    }),
    defineField({
      name: 'AnnualReportsSectionSubtitle',
      type: 'string',
      title: 'Annual Reports Section Subtitle',
      description: 'Here comes the subtitle for the Annual Reports.',
      group: 'annualReportsGroup',
    }),
    defineField({
      name: 'annualReports',
      type: 'array',
      title: 'Annual Reports',
      description:
        'Select and manage multiple annual report PDFs to display in the Annual Reports section. Each report will be accessible for viewing or download on the website.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'annualReport' }],
        },
      ],
      group: 'annualReportsGroup',
      validation: (Rule) => Rule.unique(),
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
