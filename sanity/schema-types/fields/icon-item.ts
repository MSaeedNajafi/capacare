import { defineType, defineField } from 'sanity';
import { MdImage } from 'react-icons/md';
import { IconSelectInput } from '@/sanity/components/icon-select-input';

export const iconItem = defineType({
  name: 'iconItem',
  title: 'Icon Item',
  type: 'object',
  icon: MdImage,
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Select a Material Design icon',
      components: {
        input: IconSelectInput,
      },
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'small',
      title: 'Small Size',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      description: 'description',
      icon: 'icon',
    },
    prepare({ title, description }) {
      return {
        title: title || 'No title',
        subtitle: description,
      };
    },
  },
});
