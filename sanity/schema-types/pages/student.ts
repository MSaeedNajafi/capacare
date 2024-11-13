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
      name: 'featuredImage',
      type: 'accessibleImage',
      title: 'Featured Image',
      group: 'generalGroup',
      description: 'Select featured image for become a student page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'becomeStudentTitle',
      subtitle: 'becomeStudentSubtitle',
    },
  },
});
