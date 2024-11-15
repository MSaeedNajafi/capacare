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
      name: 'title',
      type: 'string',
      title: 'Title',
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
      type: 'string',
      name: 'AnnualReportsSectionTitle',
      title: 'Annual Reports Section title',
      description: 'Here comes the title for the Annual Reports.',
      validation: (Rule) => Rule.required(),
      group: 'annualReportsGroup',
    }),
    defineField({
      type: 'string',
      name: 'AnnualReportsSectionSubtitle',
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
  ],
});
