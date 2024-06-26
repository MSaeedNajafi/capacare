import { defineField, defineType } from 'sanity';

export const accessibleImage = defineType({
  name: 'accessibleImage',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'image',
      title: 'Image',
      description: 'Select an image to display.',
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt Text',
      description: 'A short description of your image (for screen readers).',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'text',
      title: 'Caption',
      description: 'An optional caption to display below the image.',
    }),
  ],
});
