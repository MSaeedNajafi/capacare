import { defineField, defineType } from 'sanity';

export const termsOfService = defineType({
  name: 'terms-of-service',
  type: 'document',
  title: 'Terms Of Service',
  description: 'Configure the terms of service page of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Terms Of Service Page Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'portableTextEditor',
      title: 'Content',
      description: 'Create the content of your TEM here.',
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
