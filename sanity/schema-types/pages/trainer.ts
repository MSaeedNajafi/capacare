import { defineField, defineType } from 'sanity';

export const trainer = defineType({
  name: 'trainer',
  type: 'document',
  title: 'becomeTrainer',
  description: 'Configure the Become a trainer page of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Information', name: 'informationGroup' },
    { title: 'Application', name: 'applicationGroup' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      group: 'generalGroup',
      title: 'Become a trainer page title',
      description: 'Here comes the title for the Become a trainer page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      group: 'generalGroup',
      title: 'Become a trainer page subtitle',
      description: 'Here comes the subtitle for the Become a trainer page.',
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
    defineField({
      type: 'string',
      name: 'applicationSectionTitle',
      title: 'Application form section title',
      group: 'applicationGroup',
      description: 'Here comes the title for the application form section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'applicationSectionSubtitle',
      group: 'applicationGroup',
      title: 'Application form section subtitle',
      description: 'Here comes the title for the application form section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'applicationForm',
      title: 'Application Form',
      group: 'applicationGroup',
      type: 'reference',
      description: 'Select the application form to display on this page',
      to: [{ type: 'form' }],
    }),
  ],
  preview: {
    select: {
      title: 'becomeTrainerTitle',
      subtitle: 'becomeTrainerSubtitle',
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
