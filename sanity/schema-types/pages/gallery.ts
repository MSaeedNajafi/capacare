import { defineField, defineType } from 'sanity';

export const galleryPage = defineType({
  name: 'galleryPage',
  type: 'document',
  title: 'Gallery',
  description: 'Configure the gallery page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Gallery Page Preview title',
      description: 'The title of the page.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the gallery page',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the gallery page'),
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
