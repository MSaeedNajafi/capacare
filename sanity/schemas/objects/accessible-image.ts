// TODO:AP - Add descriptions to all fields.
import { defineField, defineType } from 'sanity';

export const accessibleImage = defineType({
  name: 'accessibleImage',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      type: 'image',
      title: 'Image',
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt Text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'text',
      title: 'Caption',
    }),
  ],
});
