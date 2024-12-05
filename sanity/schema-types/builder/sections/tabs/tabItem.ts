import { MdTab } from 'react-icons/md';
import { defineField, defineType } from 'sanity';
import { IconSelectInput } from '@/sanity/components/icon-select-input';

export const tabItem = defineType({
  name: 'tabItem',
  type: 'document',
  title: 'Tab Item',
  description: 'Use this functionality to create tab items. The tab items created here can be used on pages where a tab is applicable.',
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
      title: 'Tab Header Title',
      description: 'The title is shown above the tab content and is used to change the view.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'key',
      type: 'slug',
      title: 'Key',
      description: 'Use the generate button to generate this from the title.',
      validation: (Rule) => Rule.required(),
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'icon',
      type: 'string',
      title: 'Icon',
      description: 'Select a Material Design icon',
      components: {
        input: IconSelectInput,
      },
    }),
    defineField({
      name: 'content',
      title: 'Tab Content',
      type: 'portableTextEditor',
      description: 'Create the content of your tab here.',
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'Image',
      description:
        'This image is optional. If set, it will be used when the tab is selected. If tabs section has an image attached to it this image will be ignored.',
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
