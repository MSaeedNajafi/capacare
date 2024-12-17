import { defineField, defineType } from 'sanity';

export const donateSection = defineType({
  name: 'donateSection',
  title: 'Donate',
  type: 'document',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Donation options', name: 'donateGroup' },
    { title: 'Bank Transfer Details', name: 'BankTransferDetailsGroup' },
    {
      title: 'Stripe Options',
      name: 'stripePaymentOptionsGroup',
      // Hide the entire group if Stripe isn't selected
      // @ts-ignore
      hidden: ({ document }) => !document?.paymentMethods?.includes('stripe'),
    },
  ],
  description:
    'Use this functionality to create various donate sections for the website. The sections created here can be used on pages where a donate section is applicable.',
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
      description: 'Select the background color theme for this carousel section.',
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
      name: 'paymentMethods',
      type: 'array',
      title: 'Payment Methods',
      group: 'donateGroup',
      description: 'Select which payment methods should be available for donations in this section.',
      of: [
        {
          type: 'string',
          options: {
            list: [
              { title: 'Vipps', value: 'vipps' },
              { title: 'Stripe', value: 'stripe' },
            ],
          },
        },
      ],
      validation: (Rule) =>
        Rule.required()
          .min(1)
          .custom((paymentMethods) => {
            if (!paymentMethods || paymentMethods.length === 0) {
              return 'At least one payment method must be selected';
            }
            return true;
          }),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationCardTitle',
      title: 'Stripe Donation Card Title',
      description: 'Here comes the title for the Stripe donation card.',
      group: 'stripePaymentOptionsGroup',
      // Only require this field if Stripe is selected
      validation: (Rule) =>
        Rule.custom((value, context) => {
          // @ts-ignore
          const hasStripe = context.document?.paymentMethods?.includes('stripe');
          if (hasStripe && !value) {
            return 'This field is required when Stripe is selected as a payment method';
          }
          return true;
        }),
      // Hide the field if Stripe isn't selected
      // @ts-ignore
      hidden: ({ document }) => !document?.paymentMethods?.includes('stripe'),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationButtonText',
      title: 'Stripe Donation Card Button Text',
      description: 'Here comes the title for the Stripe donation card proceed to checkout button.',
      group: 'stripePaymentOptionsGroup',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          // @ts-ignore
          const hasStripe = context.document?.paymentMethods?.includes('stripe');
          if (hasStripe && !value) {
            return 'This field is required when Stripe is selected as a payment method';
          }
          return true;
        }),
      // @ts-ignore
      hidden: ({ document }) => !document?.paymentMethods?.includes('stripe'),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationModalTitle',
      title: 'Stripe Donation Checkout Title',
      description: 'Here comes the title for the Donation checkout modal.',
      group: 'stripePaymentOptionsGroup',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          // @ts-ignore
          const hasStripe = context.document?.paymentMethods?.includes('stripe');
          if (hasStripe && !value) {
            return 'This field is required when Stripe is selected as a payment method';
          }
          return true;
        }),
      // @ts-ignore
      hidden: ({ document }) => !document?.paymentMethods?.includes('stripe'),
    }),
    defineField({
      type: 'string',
      name: 'bankTransferDetailsSectionTitle',
      title: 'Bank Transfer Details Section Title',
      description: 'Here comes the title that is shown over the bank transfer details.',
      group: 'BankTransferDetailsGroup',
    }),
    defineField({
      name: 'bankTransferDetails',
      type: 'array',
      title: 'Bank Transfer Details',
      description:
        'Add bank transfer details to the donation page. You can select any bank transfer detail item which has been created using the Bank transfer detail interface. You can choose the order by reordering the list. Only published bank transfer details will show up in the list.',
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
      subtitle: 'items',
      media: 'items',
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle,
      };
    },
  },
});
