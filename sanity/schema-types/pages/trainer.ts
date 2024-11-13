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
      name: 'becomeTrainerTitle',
      group: 'generalGroup',
      title: 'Become a trainer page title',
      description: 'Here comes the title for the Become a trainer page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'becomeTrainerSubtitle',
      group: 'generalGroup',
      title: 'Become a trainer page subtitle',
      description: 'Here comes the subtitle for the Become a trainer page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      type: 'accessibleImage',
      group: 'generalGroup',
      title: 'Featured Image',
      description: 'Select featured image for Become a trainer page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'becomeTrainerTitle',
      subtitle: 'becomeTrainerSubtitle',
    },
  },
});
