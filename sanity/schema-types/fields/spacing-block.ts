import { defineType } from 'sanity';

export const spacingBlock = defineType({
  name: 'spacing',
  title: 'Spacing',
  type: 'object',
  fields: [
    {
      name: 'size',
      title: 'Size',
      type: 'string',
      initialValue: 'md',
      options: {
        list: [
          { title: 'Small', value: 'sm' },
          { title: 'Medium', value: 'md' },
          { title: 'Large', value: 'lg' },
          { title: 'Extra Large', value: 'xl' },
        ],
      },
    },
  ],
  preview: {
    select: {
      size: 'size',
    },
    prepare({ size }) {
      return {
        title: `Spacing (${size})`,
      };
    },
  },
});
