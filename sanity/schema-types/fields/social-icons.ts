import { defineField, defineType } from 'sanity';

export const socialIcons = defineType({
  name: 'socialIcons',
  title: 'Social Icons',
  type: 'object',
  fields: [
    defineField({
      name: 'platforms',
      title: 'Platforms',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'platform', title: 'Platform', type: 'string' }),
            defineField({ name: 'url', title: 'URL', type: 'url' }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
        },
      ],
    }),
  ],
});
