import { defineField, defineType } from 'sanity';

export const annualReportSection = defineType({
  name: 'annualReportSection',
  type: 'document',
  title: 'About',
  description: 'Configure the Aboutpage of the website.',
  groups: [
    { title: 'Page Details', name: 'pageDetailGroup' },
    { title: 'Annual Reports Section', name: 'annualReportsGroup' },
  ],
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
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
      name: 'background',
      type: 'string',
      title: 'Background',
      group: 'pageDetailGroup',
      description: 'Select the background color theme for this carousel section.',
      initialValue: 'background',
      options: {
        list: [
          { title: 'White', value: 'background' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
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
  preview: {
    select: {
      title: 'previewTitle',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
