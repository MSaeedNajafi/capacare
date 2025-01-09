import { defineField, defineType } from 'sanity';

export const footerBuilder = defineType({
  name: 'footerBuilder',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'footerName',
      type: 'string',
      title: 'Footer Name',
      description: 'The name of the footer, this will only be displayed inside the CMS.',
    }),
    defineField({
      name: 'columns',
      title: 'Footer Columns',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Column',
          fields: [
            defineField({
              name: 'title',
              title: 'Column Name',
              type: 'string',
              description: 'An optional name for this column. This will also serve as the column’s title on the frontend if enabled.',
            }),
            defineField({
              name: 'showHeader',
              title: 'Display Column Title',
              type: 'boolean',
              description: 'Enable this toggle to display the column title on the frontend.',
              initialValue: true,
            }),
            defineField({
              name: 'showIconWithHeader',
              title: 'Display Icon Next to Title',
              type: 'boolean',
              description:
                'Enable this toggle to display an icon alongside the column title on the frontend. This option is only available if the column title is displayed.',
              hidden: ({ parent }) => !parent?.showHeader,
              initialValue: false,
            }),

            defineField({
              name: 'content',
              title: 'Content',
              type: 'array',
              of: [
                { type: 'reference', to: [{ type: 'navigation' }] },
                { type: 'logo' },
                { type: 'description' },
                { type: 'icons' },
                { type: 'address' },
                { type: 'separator' },
                { type: 'link' },
              ],
              description: 'Add one or more content types for this column.',
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(5).error('You can have up to 5 columns.'),
    }),
    defineField({
      name: 'copyright',
      title: 'Copyright Section',
      type: 'string',
      description: 'If a copyright text is provided, it will be displayed at the bottom of the page. Otherwise, no copyright text will be shown.',
    }),
  ],
  preview: {
    select: {
      title: 'footerName',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
