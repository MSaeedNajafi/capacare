import { capitalize } from '@/lib/utils/capitalize/capitalize';
import { BsStarFill } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const callToAction = defineType({
  name: 'callToAction',
  type: 'object',
  title: 'Call to Action',
  description: 'Configure a call to action button.',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      title: 'Label',
      description: 'The text displayed on the button.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      type: 'string',
      title: 'URL or Path',
      description:
        'Enter where the button should take users when clicked. You can either: \n\n1. Link to another page on this website by starting with a forward slash (for example: "/about" to link to the About page) \n\n2. Link to an external website by entering a complete web address (starting with https://) \n\n3. Create an email link by starting with mailto: (for example: mailto:contact@example.com) \n\n4. Create a phone number link by starting with tel: (for example: tel:+1234567890)',
      validation: (Rule) =>
        Rule.required().custom((href: string | undefined) => {
          if (!href) {
            return 'URL or path is required';
          }

          if (href.startsWith('/')) {
            return true;
          }

          try {
            const url = new URL(href);
            const allowedSchemes = ['https', 'mailto', 'tel'];
            if (!allowedSchemes.includes(url.protocol.replace(':', ''))) {
              return 'URL must start with https://, mailto:, or tel:';
            }
            return true;
          } catch (error) {
            return 'Must be either a valid URL (starting with https://, mailto:, or tel:) or an internal path (starting with /)';
          }
        }),
    }),
    defineField({
      name: 'buttonType',
      type: 'string',
      title: 'Button Type',
      description:
        'The type of button to display. This option will impact the style of the button. If no selection is made, the button will default to the Primary style.',
      options: {
        list: [
          { title: 'Primary', value: 'btn-primary' },
          { title: 'Secondary', value: 'btn-secondary' },
          { title: 'Tertiary', value: 'btn-tertiary' },
        ],
      },
      initialValue: 'btn-primary',
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'buttonType',
      media: 'BsStarFill',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: `Button Type: ${capitalize(subtitle.replace('btn-', ''))}`,
        media: BsStarFill,
      };
    },
  },
});
