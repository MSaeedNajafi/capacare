import { BsGem } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const tabItem = defineType({
  name: 'tabItem',
  type: 'document',
  title: 'Tab Item',
  description: 'Use this functionality to create tab items. The tab items created here can be used on pages where a tab is applicable.',
  icon: BsGem,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'The title of the tab item.',
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'Image',
      description: 'The logo or image of the tab item.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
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
