import { defineField, defineType } from 'sanity';

export const donate = defineType({
  name: 'donate',
  type: 'document',
  title: 'Donate',
  description: 'Configure the donate page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Donate Page Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the donate page',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the donate page'),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seoMetaFields',
      description: 'Configure SEO metadata for the donate page',
    }),
  ],
  preview: {
    select: {
      title: 'title',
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
