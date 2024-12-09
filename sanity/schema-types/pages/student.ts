import { defineField, defineType } from 'sanity';

export const student = defineType({
  name: 'student',
  type: 'document',
  title: 'becomeStudent',
  description: 'Configure the becomeStudent page of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Information', name: 'informationGroup' },
    { title: 'Application', name: 'applicationGroup' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'Student Page Preview Title',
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
