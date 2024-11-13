import { defineField, defineType } from 'sanity';

export const donate = defineType({
  name: 'donate',
  type: 'document',
  title: 'Donate',
  description: 'Configure the donate page of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Stripe Donation', name: 'stripeGroup' },
    { title: 'Bank Transfer Cards', name: 'BankTransferCards' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'donateTitle',
      title: 'Donate Section title',
      group: 'generalGroup',
      description: 'Here comes the title for the Donate page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'donateSubtitle',
      title: 'Donate Section Subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the Donate page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      type: 'accessibleImage',
      title: 'Featured Image',
      group: 'generalGroup',
      description: 'Select featured image for donate page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationCardTitle',
      title: 'Stripe Donation Card Title',
      description: 'Here comes the title for the Stripe donation card.',
      group: 'stripeGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationButtonText',
      title: 'Stripe Donation Button Text',
      description: 'Here comes the title for the Stripe donation card Donate button.',
      group: 'stripeGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationModalTitle',
      title: 'Stripe Donation Modal Title',
      description: 'Here comes the title for the Donation modal.',
      group: 'stripeGroup',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'donateTitle',
      subtitle: 'donateSubtitle',
    },
  },
});
