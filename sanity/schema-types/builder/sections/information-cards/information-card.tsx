import { MdTab } from 'react-icons/md';
import { defineField, defineType } from 'sanity';
import { IconSelectInput } from '@/sanity/components/icon-select-input';

export const informationCard = defineType({
  name: 'informationCard',
  type: 'document',
  title: 'Information Card Item',
  description:
    'Use this functionality to create Information Card items. The Information Card items created here can be used on pages where a Information Card is applicable.',
  icon: MdTab,
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'This text is not shown on the website. It is only used to make the section recognisable here in the Content manager.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Information Card Header Title',
      description: 'The title is shown above the Information Card content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      type: 'string',
      title: 'Icon',
      description: 'Select a Material Design icon shown in card header',
      components: {
        input: IconSelectInput,
      },
    }),
    defineField({
      name: 'content',
      title: 'Information Card Content',
      type: 'portableTextEditor',
      description: 'Create the content of your Information Card here.',
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      media: 'image',
      subtitle: 'description',
      icon: 'icon',
    },
    prepare({ title, media, subtitle }) {
      return {
        title,
        media: media?.image,
        subtitle,
      };
    },
  },
});
