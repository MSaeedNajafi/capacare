import { defineField, defineType } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  type: 'document',
  title: 'Homepage',
  description: 'Configure the homepage of the website.',
  groups: [
    { title: 'Hero Section', name: 'hero' },
    { title: 'Sponsors Section', name: 'sponsors' },
  ],
  fieldsets: [
    {
      name: 'heroImageFieldSet',
      title: 'Hero Image Configuration',
      description: 'Configure the hero section of the homepage.',
      options: {
        collapsible: true,
        collapsed: false,
      },
    },
  ],
  fields: [
    defineField({
      name: 'heroImage',
      type: 'accessibleImage',
      title: 'Hero Image',
      description: 'Select an image to display in the hero section.',
      validation: (Rule) => Rule.required(),
      group: 'hero',
      fieldset: 'heroImageFieldSet',
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'The title of the homepage.',
      validation: (Rule) => Rule.required(),
      group: 'hero',
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
      description: 'The subtitle of the homepage.',
      validation: (Rule) => Rule.required(),
      group: 'hero',
    }),
  ],
});
