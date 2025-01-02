import { defineField, defineType } from 'sanity';

export const footer = defineType({
  name: 'siteFooter',
  title: 'Site Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'footer',
      type: 'reference',
      title: 'Site Footer',
      to: [{ type: 'footerBuilder' }],
      description: 'Select a footer to be used across the entire website.',
      validation: (Rule) => Rule.required().error('You must select a footer.'),
    }),
  ],
  preview: {
    select: {
      title: 'footer.footerName',
    },
    prepare({ title }) {
      return {
        title: title ? `Footer: ${title}` : 'No footer selected',
      };
    },
  },
});
