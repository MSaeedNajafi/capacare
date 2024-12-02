import { defineField, defineType } from 'sanity';

export const informationCardSection = defineType({
  name: 'informationCardSection',
  title: 'Information',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Information cards', name: 'informationGroup' },
  ],
  description:
    'Use this functionality to create various information sections for the website. The sections created here can be used on pages where a information card section is applicable.',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'This text is not shown on the website. It is only used to make the section recognisable here in the Content manager.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'generalGroup',
      description: 'This text will be displayed as the main title of the information section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'generalGroup',
      description: 'This text will be displayed as the subtitle of the information section.',
    }),
    defineField({
      name: 'background',
      type: 'string',
      title: 'Background',
      group: 'generalGroup',
      description: 'Select the background color theme for this carousel section.',
      initialValue: 'background',
      options: {
        list: [
          { title: 'White', value: 'background' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'infoCards',
      group: 'informationGroup',
      title: 'Information Cards',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'informationCard' }] }],
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'Image',
      description:
        'This image is optional. If set, only one image will be used next to the information. The images set in tab items will be ignored.',
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'items',
      media: 'items',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle,
      };
    },
  },
});
