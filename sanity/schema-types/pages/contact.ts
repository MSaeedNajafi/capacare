import { defineField, defineType } from 'sanity';

export const contact = defineType({
  name: 'contact',
  type: 'document',
  title: 'Contact',
  description: 'Configure the contact page of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Details', name: 'detailsGroup' },
    { title: 'Contact Form', name: 'contactFormGroup' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'Contact Page Preview title',
      group: 'generalGroup',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the homepage',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the homepage'),
    }),
  ],
  preview: {
    select: {
      pageBuilder: 'pageBuilder.title',
    },
    prepare({ pageBuilder }) {
      return {
        subtitle: pageBuilder ? `Using page builder: ${pageBuilder}` : 'No page builder selected',
      };
    },
  },
});
