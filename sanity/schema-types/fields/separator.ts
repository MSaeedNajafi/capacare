import { defineField, defineType } from 'sanity';

export const separator = defineType({
  name: 'separator',
  title: 'Separator',
  type: 'object',
  fields: [
    defineField({
      name: 'style',
      title: 'Style',
      type: 'string',
      options: {
        list: [
          { title: 'Solid', value: 'border-solid' },
          { title: 'Dashed', value: 'border-dashed' },
          { title: 'Dotted', value: 'border-dotted' },
        ],
      },
      description: 'Choose the style of the separator. You can select between a solid line or a dashed/dotted line to visually separate content.',
    }),
  ],
});
