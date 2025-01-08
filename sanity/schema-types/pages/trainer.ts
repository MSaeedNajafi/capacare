import { defineField, defineType } from 'sanity';

export const trainer = defineType({
  name: 'trainer',
  type: 'document',
  title: 'Trainer',
  description: 'Configure the trainer page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Trainer Page Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the trainer page',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the trainer page'),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seoMetaFields',
      description: 'Configure SEO metadata for the trainer page',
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
