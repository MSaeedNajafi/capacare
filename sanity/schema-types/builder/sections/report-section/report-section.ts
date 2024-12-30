import { defineField, defineType } from 'sanity';

export const reportSection = defineType({
  name: 'reportSection',
  type: 'document',
  title: 'Report Section',
  description: 'Configure the About page of the website.',
  groups: [
    { title: 'Page Details', name: 'pageDetailGroup' },
    { title: 'Reports Section', name: 'reportsGroup' },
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
      name: 'reportsSectionTitle',
      type: 'string',
      title: 'Reports Section title',
      description: 'Here comes the title for the Reports.',
      validation: (Rule) => Rule.required(),
      group: 'reportsGroup',
    }),
    defineField({
      name: 'reportsSectionSubtitle',
      type: 'string',
      title: 'Reports Section Subtitle',
      description: 'Here comes the subtitle for the Reports.',
      group: 'reportsGroup',
    }),
    defineField({
      name: 'background',
      type: 'string',
      title: 'Background',
      group: 'pageDetailGroup',
      description: 'Select the background color theme for this report section.',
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
      name: 'reports',
      type: 'array',
      title: 'Reports',
      description:
        'Select and manage multiple report PDFs to display in the Reports section. Each report will be accessible for viewing or download on the website.',
      of: [
        {
          type: 'reference',
          to: [{ type: 'report' }],
        },
      ],
      group: 'reportsGroup',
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
