import { BsGem } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const sponsor = defineType({
  name: 'sponsor',
  type: 'document',
  description: 'Use this functionality to create sponsors. The sponsors created here can be used on pages where a sponsor section is applicable.',
  icon: BsGem,
  fields: [
    defineField({
      name: 'sponsorName',
      type: 'string',
      title: 'Sponsor Name',
      description: 'The name of the sponsor.',
    }),
    defineField({
      name: 'sponsorLocation',
      type: 'string',
      title: 'Sponsor Location',
      description: 'The location of the sponsor.',
    }),
    defineField({
      name: 'sponsorDescription',
      type: 'text',
      title: 'Sponsor Description',
      description: 'A brief description of the sponsor.',
    }),
    defineField({
      name: 'sponsorUrl',
      type: 'url',
      title: 'Sponsor URL',
      description: "The URL for the sponsor's website.",
    }),
    defineField({
      name: 'sponsorLogo',
      type: 'accessibleImage',
      title: 'Sponsor Logo',
      description: 'The logo or image of the sponsor.',
    }),
  ],
  preview: {
    select: {
      title: 'sponsorName',
      media: 'sponsorLogo',
      subtitle: 'sponsorDescription',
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
