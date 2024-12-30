import { defineField, defineType } from 'sanity';

export const donateSection = defineType({
  name: 'donateSection',
  title: 'Donate',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Payment Settings', name: 'paymentSettingsGroup' },
    { title: 'Stripe Options', name: 'stripePaymentOptionsGroup' },
    { title: 'Bank Transfer Details', name: 'BankTransferDetailsGroup' },
  ],
  description: 'Configure donation sections with country-specific payment methods. Stripe is available by default for all countries.',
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
      name: 'countryPaymentMethods',
      type: 'array',
      title: 'Country-Specific Payment Methods',
      description: 'Configure additional payment methods for specific countries. Stripe is enabled by default for all countries.',
      group: 'paymentSettingsGroup',
      of: [{ type: 'reference', to: [{ type: 'countryPaymentMethod' }] }],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: 'stripeDonationCardTitle',
      type: 'string',
      title: 'Stripe Donation Card Title',
      description: 'Title for the Stripe donation card.',
      group: 'stripePaymentOptionsGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stripeDonationButtonText',
      type: 'string',
      title: 'Stripe Donation Card Button Text',
      description: 'Text for the Stripe donation card proceed to checkout button.',
      group: 'stripePaymentOptionsGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stripeDonationModalTitle',
      type: 'string',
      title: 'Stripe Donation Checkout Title',
      description: 'Title for the Donation checkout modal.',
      group: 'stripePaymentOptionsGroup',
      validation: (Rule) => Rule.required(),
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
