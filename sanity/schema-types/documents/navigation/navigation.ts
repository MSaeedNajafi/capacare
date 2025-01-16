import { defineField, defineType } from 'sanity';
import { ArrayMemberWithoutDelete } from '@/sanity/schema-types/documents/navigation/array-member-without-delete';

export const navigation = defineType({
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    defineField({
      name: 'navItems',
      title: 'Navigation Items',
      description:
        "Change the the name of the navigation item in navbar. Turn off 'Show in navigation' to hide page from navbar. Drag navigation items to different positions to change the order they are shown in the navbar.",
      type: 'array',
      components: {
        input: ArrayMemberWithoutDelete,
      },
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label Text',
              type: 'string',
              description: 'The text that appears in the navigation',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'url',
              title: 'Page Path',
              type: 'string',
              description: 'The path to the page (e.g., "/" (Home), "/about", "/contact")',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'isEnabled',
              title: 'Show in Navigation',
              type: 'boolean',
              description: 'Toggle to show/hide this link in the navigation',
              initialValue: true,
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'path',
              enabled: 'isEnabled',
            },
            prepare({ title, enabled }) {
              return {
                title: title,
                subtitle: `${enabled ? '(Enabled)' : '(Disabled)'}`,
              };
            },
          },
        },
      ],
    }),
  ],
});
