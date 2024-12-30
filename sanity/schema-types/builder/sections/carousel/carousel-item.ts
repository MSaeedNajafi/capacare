import { BsGem } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const carouselItem = defineType({
  name: 'carouselItem',
  type: 'document',
  title: 'Carousel Item',
  description:
    'Use this functionality to create carousel items. The carousel items created here can be used on pages where a carousel is applicable.',
  icon: BsGem,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Name',
      description: 'The name of the carousel item. (Max 40 characters)',
      validation: (Rule) => Rule.required().max(40).error('Name is required and must be less than 100 characters'),
    }),
    defineField({
      name: 'location',
      type: 'string',
      title: 'Location',
      description: 'The location of the carousel item. (Max 40 characters)',
      validation: (Rule) => Rule.required().max(40).error('Description is required and must be less than 500 characters'),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      description: 'A brief description of the carousel item. (Max 260 characters)',
      validation: (Rule) => Rule.required().max(260).error('Location is required and must be less than 200 characters'),
    }),
    defineField({
      name: 'url',
      type: 'url',
      title: 'URL',
      description: "The URL for the carousel item's website.",
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'image',
      description: 'The logo or image of the carousel item.',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
      subtitle: 'description',
    },
    prepare({ title, media, subtitle }) {
      return {
        title,
        media: media.image,
        subtitle,
      };
    },
  },
});
