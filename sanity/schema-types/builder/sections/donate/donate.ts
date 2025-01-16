import { defineField, defineType } from 'sanity';

export const donateSection = defineType({
  name: 'donateSection',
  title: 'Donate',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Payment Settings', name: 'paymentSettingsGroup' },
    { title: 'Donorbox Settings', name: 'donorboxSettingsGroup' },
    { title: 'Bank Transfer Details', name: 'BankTransferDetailsGroup' },
  ],
  description: 'Configure donation sections with country-specific payment methods.',
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'generalGroup',
      description: 'This text will be displayed as the main title of the donate section.',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'generalGroup',
      description: 'This text will be displayed as the subtitle of the donate section.',
    }),
    defineField({
      name: 'background',
      type: 'string',
      title: 'Background',
      group: 'generalGroup',
      description: 'Select the background color theme for this section.',
      initialValue: 'background',
      options: {
        list: [
          { title: 'White', value: 'background' },
          { title: 'Secondary', value: 'secondary' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'accessibleImage',
      title: 'Image',
      description: 'This image will be used next to the tabs. Its height will adjust to the images next to it.',
    }),
    defineField({
      name: 'defaultInternationalDonorboxForm',
      type: 'url',
      title: 'Default International Donorbox Form',
      description: 'The default Donorbox form URL that will be used when no country-specific form is configured',
      group: 'donorboxSettingsGroup',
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
    defineField({
      name: 'countryDonorboxForms',
      type: 'array',
      title: 'Country-Specific Donorbox Forms',
      description: 'Configure Donorbox forms for specific countries.',
      group: 'donorboxSettingsGroup',
      of: [{ type: 'reference', to: [{ type: 'countryDonorboxForm' }] }],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'countryPaymentMethods',
      type: 'array',
      title: 'Country-Specific Payment Methods',
      description: 'Configure payment methods for specific countries.',
      group: 'paymentSettingsGroup',
      of: [{ type: 'reference', to: [{ type: 'countryPaymentMethod' }] }],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'bankTransferDetailsSectionTitle',
      type: 'string',
      title: 'Bank Transfer Details Section Title',
      description: 'Title shown over the bank transfer details.',
      group: 'BankTransferDetailsGroup',
    }),
    defineField({
      name: 'bankTransferDetails',
      type: 'array',
      title: 'Bank Transfer Details',
      description:
        'Add bank transfer details to the donation page. You can select any bank transfer detail item which has been created using the Bank transfer detail interface.',
      of: [{ type: 'reference', to: [{ type: 'bankTransferDetails' }] }],
      options: {
        sortable: true,
      },
      group: 'BankTransferDetailsGroup',
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'title',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle,
      };
    },
  },
});
