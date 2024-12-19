import { defineField, defineType } from 'sanity';

export const formSection = defineType({
  name: 'formSection',
  title: 'Form',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Form fields', name: 'formFieldsGroup' },
  ],
  description:
    'Use this functionality to create various form sections for the website. The sections created here can be used on pages where a form section is applicable.',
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
      description: 'This text will be displayed as the main title of the form section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'generalGroup',
      description: 'This text will be displayed as the subtitle of the form section.',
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
      name: 'fields',
      group: 'formFieldsGroup',
      title: 'Form Fields',
      type: 'array',
      of: [{ type: 'formField' }],
    }),
    defineField({
      name: 'submitButtonText',
      group: 'formFieldsGroup',
      title: 'Submit Button Text',
      type: 'string',
      initialValue: 'Submit',
      validation: (Rule) => Rule.required(),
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
