// TODO:AP - Add descriptions to all fields.
import { defineField, defineType } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  type: 'document',
  title: 'Homepage',
  groups: [
    { title: 'Hero Section', name: 'hero' },
    { title: 'Sponsors Section', name: 'sponsors' },
  ],
  fieldsets: [
    {
      name: 'heroImageFieldSet',
      title: 'Hero Image Configuration',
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
      validation: (Rule) => Rule.required(),
      group: 'hero',
      fieldset: 'heroImageFieldSet',
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
      group: 'hero',
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
      validation: (Rule) => Rule.required(),
      group: 'hero',
    }),
  ],
});
