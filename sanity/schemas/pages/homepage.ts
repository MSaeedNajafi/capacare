// TODO:AP - Create CTA type of type object and then add here in the hero section
// TODO:AP - Investigate how to convert the home page into an array with references to heroSection, sponsorsSection, blogSection, etc.
// TODO:AP - Look at errors in console within cms
import { client } from '@/sanity/lib/sanity-client/client';
import { defineField, defineType, ValidationContext } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  type: 'document',
  title: 'Homepage',
  description: 'Configure the homepage of the website.',
  groups: [
    { title: 'Hero Section', name: 'heroGroup' },
    { title: 'Sponsors Section', name: 'sponsorsGroup' },
  ],
  fieldsets: [
    {
      name: 'heroImageFieldSet',
      title: 'Hero Image Configuration',
      description: 'Configure the hero image of the homepage.',
      options: {
        collapsible: true,
        collapsed: false,
      },
    },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'The title of the homepage. This is displayed on the hero section.',
      validation: (Rule) => Rule.required(),
      group: 'heroGroup',
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
      description: 'The subtitle of the homepage. This is displayed on the hero section.',
      validation: (Rule) => Rule.required(),
      group: 'heroGroup',
    }),
    defineField({
      name: 'heroImage',
      type: 'accessibleImage',
      title: 'Hero Image',
      description: 'Select an image to display in the hero section.',
      validation: (Rule) => Rule.required(),
      group: 'heroGroup',
      fieldset: 'heroImageFieldSet',
    }),
    defineField({
      name: 'sponsors',
      type: 'array',
      title: 'Sponsors',
      description:
        'Add sponsors to the homepage. You can select any sponsor which has been created using the Sponsors interface. You can choose the order by reordering the list. Only published sponsors will show up in the list.',
      // TODO:AP - Check with team which interface we prefer
      // of: [{ type: 'reference', to: [{ type: 'sponsor' }] }],
      of: [{ type: 'sponsor' }],
      validation: (Rule) => Rule.unique().min(4),
      group: 'sponsorsGroup',
    }),
  ],
});
