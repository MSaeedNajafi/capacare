import { defineField, defineType } from 'sanity';
import { isoCountries } from '@/utils/iso-3166-countries/country-codes';

export const countryDonorboxForm = defineType({
  name: 'countryDonorboxForm',
  title: 'Country Specific Donorbox Form',
  type: 'document',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'Give this configuration a recognizable name (e.g., "Norway Donorbox Form")',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'object',
      fields: [
        {
          name: 'code',
          title: 'Country Code',
          type: 'string',
          validation: (Rule) => Rule.required(),
          options: {
            list: isoCountries.map((country) => ({
              title: country.Name,
              value: country.Code,
            })),
          },
        },
      ],
    }),
    defineField({
      name: 'donorboxUrl',
      type: 'url',
      title: 'Donorbox Form URL',
      description: 'The embedded Donorbox form URL (e.g., https://donorbox.org/embed/your_form)',
      validation: (Rule) =>
        Rule.required()
          .uri({
            scheme: ['https'],
          })
          .custom((url) => {
            if (!url?.startsWith('https://donorbox.org/embed/')) {
              return 'URL must be a valid Donorbox embed URL starting with https://donorbox.org/embed/';
            }
            return true;
          }),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      country: 'country.code',
      url: 'donorboxUrl',
    },
    prepare(selection) {
      const { title, country, url } = selection;
      return {
        title: String(title),
        subtitle: `${country} - ${url}`,
      };
    },
  },
});
