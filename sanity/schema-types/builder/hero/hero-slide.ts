import { defineField, defineType } from 'sanity';

export const heroSlide = defineType({
  name: 'heroSlide',
  type: 'document',
  title: 'Hero Slide',
  description: 'Slide for a hero section containing an image, a title, a subtitle, and a call to action.',
  fields: [
    defineField({
      name: 'toptitle',
      type: 'string',
      title: 'Toptitle',
      description: 'The top title for this slide. This is displayed as an overlay on the image selected on this slide.',
    }),
    defineField({
      name: 'maintitle',
      type: 'string',
      title: 'Maintitle',
      description: 'The title for this slide. This is displayed as an overlay on the image selected on this slide.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'text',
      title: 'Subtitle',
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
      maintitle: 'maintitle',
      subtitle: 'subtitle',
      media: 'heroImage',
    },
    prepare({ maintitle, subtitle, media }) {
      return {
        title: maintitle,
        subtitle: subtitle,
        media,
      };
    },
  },
});
