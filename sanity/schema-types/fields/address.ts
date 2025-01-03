import { defineField, defineType } from 'sanity';

export const address = defineType({
  name: 'address',
  title: 'Address',
  type: 'object',
  fields: [
    defineField({
      name: 'recipient',
      title: 'Recipient',
      type: 'string',
      description: 'Name or entity receiving the mail (e.g., c/o Dr. Håkon Bolkan)',
    }),
    defineField({
      name: 'line1',
      title: 'Line 1',
      type: 'string',
      description: 'First line of the address.',
    }),
    defineField({
      name: 'line2',
      title: 'Line 2',
      type: 'string',
      description: 'Second line of the address (optional).',
    }),
    defineField({
      name: 'streetAddress',
      title: 'Street Address',
      type: 'string',
      description: 'Street address or postbox (e.g., Postboks 3250 Sluppen)',
    }),
    defineField({
      name: 'postalCode',
      title: 'Postal Code',
      type: 'string',
      description: 'Postal code (e.g., N-7006 Trondheim)',
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      description: 'Country name (e.g., Norge)',
    }),
  ],
});
