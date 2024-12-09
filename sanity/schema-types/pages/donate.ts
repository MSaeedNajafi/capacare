import { defineField, defineType } from 'sanity';

export const donate = defineType({
  name: 'donate',
  type: 'document',
  title: 'Donate',
  description: 'Configure the donate page of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'Stripe Donation Card', name: 'stripeCardGroup' },
    { title: 'Stripe Donation Checkout', name: 'stripeModalGroup' },
    { title: 'Bank Transfer Details', name: 'BankTransferDetailsGroup' },
  ],
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'Donate Page Preview Title',
      group: 'generalGroup',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      title: 'Donate Section Subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the Donate page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pageBuilder',
      type: 'reference',
      title: 'Page Builder',
      description: 'Select a page builder configuration to use for the homepage',
      to: [{ type: 'page' }],
      validation: (Rule) => Rule.required().error('A page builder configuration is required for the homepage'),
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
      group: 'stripeCardGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationButtonText',
      title: 'Stripe Donation Card Button Text',
      description: 'Here comes the title for the Stripe donation card proceed to checkout button.',
      group: 'stripeCardGroup',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'stripeDonationModalTitle',
      title: 'Stripe Donation Checkout Title',
      description: 'Here comes the title for the Donation checkout modal.',
      group: 'stripeModalGroup',
      validation: (Rule) => Rule.required(),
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
      title: 'donateTitle',
      subtitle: 'donateSubtitle',
      pageBuilder: 'pageBuilder.title',
    },
    prepare({ title, pageBuilder }) {
      return {
        title,
        subtitle: pageBuilder ? `Using page builder: ${pageBuilder}` : 'No page builder selected',
      };
    },
  },
});
