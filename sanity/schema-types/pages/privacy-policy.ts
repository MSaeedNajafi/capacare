import { defineField, defineType } from 'sanity';

export const privacyPolicy = defineType({
  name: 'privacy-policy',
  type: 'document',
  title: 'Privacy Policy',
  description: 'Configure the Privacy policy page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Privacy policy Page Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'portableTextEditor',
      title: 'Content',
      description: 'Create the content of your Privacy Policy here.',
      type: 'portableTextEditor',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
