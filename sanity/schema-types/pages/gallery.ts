import { defineField, defineType } from 'sanity';

export const galleryPage = defineType({
  name: 'gallery',
  type: 'document',
  title: 'Gallery',
  description: 'Configure the gallery page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Gallery Page Preview title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the gallery page',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the gallery page'),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seoMetaFields',
      description: 'Configure SEO metadata for the gallery page',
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
