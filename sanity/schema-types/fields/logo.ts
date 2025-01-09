import { defineField, defineType } from 'sanity';

export const logo = defineType({
  name: 'logo',
  title: 'Logo',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Logo Image',
      type: 'image',
      options: { hotspot: true },
      description: 'The image of the logo. You can upload an image.',
    }),
    defineField({
      name: 'altText',
      title: 'Alt Text',
      type: 'string',
      description: 'The alternative text for the logo image, used for accessibility and SEO purposes.',
    }),
  ],
});
