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
      name: 'becomeStudentTitle',
      title: 'Become a student page title',
      group: 'generalGroup',
      description: 'Here comes the title for the Become a student page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'becomeStudentSubtitle',
      title: 'Become a student page subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the Become a student page.',
      validation: (Rule) => Rule.required(),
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
      title: 'becomeStudentTitle',
      subtitle: 'becomeStudentSubtitle',
    },
  },
});
