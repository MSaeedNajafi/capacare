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
              title: 'Column Title',
              type: 'string',
              description: 'Optional title for this column.',
            }),
            defineField({
              name: 'showHeader',
              title: 'Show Column Header',
              type: 'boolean',
              description: 'Toggle to show or hide the column header.',
              initialValue: true,
            }),
            defineField({
              name: 'showIconWithHeader',
              title: 'Show Icon with Header',
              type: 'boolean',
              description: 'Toggle to show an icon next to the header on the frontend.',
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
              ],
              description: 'Add one or more content types for this column.',
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(4).error('You can have up to 4 columns.'),
    }),
    defineField({
      name: 'copyright',
      title: 'Copyright Section',
      type: 'string',
      description: 'Optional copyright text to display at the bottom.',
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
