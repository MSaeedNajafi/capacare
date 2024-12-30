import { defineField, defineType } from 'sanity';
import { isoCountries } from '@/utils/iso-3166-countries/country-codes';

export const countryPaymentMethod = defineType({
  name: 'countryPaymentMethod',
  title: 'Country Payment Method',
  type: 'document',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'Give this configuration a recognizable name (e.g., "Norway with Vipps")',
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
      name: 'additionalPaymentMethods',
      type: 'array',
      title: 'Additional Payment Methods',
      description: 'Select additional payment methods for this country (Stripe is enabled by default)',
      of: [
        {
          type: 'string',
          options: {
            list: [
              { title: 'Vipps', value: 'vipps' },
              // Add more payment methods as they are developed
            ],
          },
        },
      ],
      validation: (Rule) => Rule.required().unique(),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      country: 'country.code',
      methods: 'additionalPaymentMethods',
    },
    prepare({ title, country, methods = [] }) {
      return {
        title: title,
        subtitle: `${country} - Additional methods: ${methods.join(', ')}`,
      };
    },
  },
});
