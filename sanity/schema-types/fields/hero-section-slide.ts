import { defineArrayMember, defineField } from 'sanity';

export const heroSectionSlide = defineArrayMember({
  name: 'heroSectionSlide',
  type: 'object',
  title: 'Hero Section Slide',
  description: 'Slide for a hero section containing an image, a title, a subtitle, and a call to action.',
  fields: [
    defineField({
      name: 'topTitle',
      type: 'string',
      title: 'TopTitle',
      description: 'The top title for this slide. This is displayed as an overlay on the image selected on this slide.',
    }),
    defineField({
      name: 'mainTitle',
      type: 'string',
      title: 'MainTitle',
      description: 'The title for this slide. This is displayed as an overlay on the image selected on this slide.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subTitle',
      type: 'text',
      title: 'SubTitle',
      description: 'The subtitle for this slide. This is displayed as an overlay on the image selected on this slide.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroCtas',
      type: 'array',
      title: 'Hero Call to Action Buttons',
      description:
        'Configure the call to action buttons displayed on this slide. You can add up to 2 buttons and a minimum of one. This is displayed as an overlay on the image selected on this slide.',
      of: [{ type: 'callToAction' }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'heroImage',
      type: 'accessibleImage',
      title: 'Hero Slide Image',
      description: 'The image for this slide. The image will appear as a background image, with the other elements overlayed on top of it.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      mainTitle: 'mainTitle',
      subTitle: 'subTitle',
      media: 'heroImage',
    },
    prepare({ mainTitle, subTitle, media }) {
      return {
        title: mainTitle,
        subtitle: subTitle,
        media,
      };
    },
  },
});
