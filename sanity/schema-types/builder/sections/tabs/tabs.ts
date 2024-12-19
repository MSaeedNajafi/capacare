import { defineField, defineType } from 'sanity';

export const tabsSection = defineType({
  name: 'tabsSection',
  title: 'Tabs',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Tabs fields', name: 'tabsGroup' },
  ],
  description:
    'Use this functionality to create various tabs sections for the website. The sections created here can be used on pages where a tabs section is applicable.',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'generalGroup',
      description: 'This text will be displayed as the main title of the tabs section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'generalGroup',
      description: 'This text will be displayed as the subtitle of the tabs section.',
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
      name: 'tabItems',
      group: 'tabsGroup',
      title: 'Tab Items',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'tabItem' }] }],
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'Image',
      description: 'This image is optional. If set, only one image will be used next to the tabs. The images set in tab items will be ignored.',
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
