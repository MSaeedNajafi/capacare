import { capitalize } from '@/lib/utils/capitalize/capitalize';
import { BsStarFill } from 'react-icons/bs';
import { defineArrayMember, defineField } from 'sanity';

// TODO:AP - Consider adding a visual to the button preview which shows what the button type selected will look like. Maybe don't do this if we have live preview functionality.

export const callToAction = defineArrayMember({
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
      type: 'url',
      title: 'URL',
      description: 'The URL the button links to.',
      validation: (Rule) =>
        Rule.required().uri({
          scheme: ['https', 'mailto', 'tel'],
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
