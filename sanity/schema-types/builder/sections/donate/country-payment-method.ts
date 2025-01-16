import { defineField, defineType } from 'sanity';
import { isoCountries } from '@/utils/iso-3166-countries/country-codes';

interface PaymentMethod {
  method: string;
  vipps_message?: string;
  vipps_title?: string;
  stripe_donation_card_title?: string;
  stripe_donation_button_text?: string;
  stripe_donation_modal_title?: string;
}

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
      description: 'Configure payment methods for this country',
      of: [
        {
          type: 'object',
          title: 'Payment Method',
          fields: [
            {
              name: 'method',
              type: 'string',
              title: 'Payment Method',
              options: {
                list: [
                  { title: 'Stripe', value: 'stripe' },
                  { title: 'Vipps', value: 'vipps' },
                  // Add more payment methods as they are developed
                ],
              },
              validation: (Rule) => Rule.required(),
            },
            // Stripe-specific fields
            {
              name: 'stripe_donation_card_title',
              type: 'string',
              title: 'Stripe Donation Card Title',
              description: 'Title for the Stripe donation card.',
              hidden: ({ parent }) => parent?.method !== 'stripe',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const { parent } = context;
                  // @ts-ignore
                  if (parent?.method === 'stripe' && !value) {
                    return 'Stripe donation card title is required for Stripe payment method';
                  }
                  return true;
                }),
            },
            {
              name: 'stripe_donation_button_text',
              type: 'string',
              title: 'Stripe Donation Card Button Text',
              description: 'Text for the Stripe donation card proceed to checkout button.',
              hidden: ({ parent }) => parent?.method !== 'stripe',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const { parent } = context;
                  // @ts-ignore
                  if (parent?.method === 'stripe' && !value) {
                    return 'Stripe donation button text is required for Stripe payment method';
                  }
                  return true;
                }),
            },
            {
              name: 'stripe_donation_modal_title',
              type: 'string',
              title: 'Stripe Donation Checkout Title',
              description: 'Title for the Donation checkout modal.',
              hidden: ({ parent }) => parent?.method !== 'stripe',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const { parent } = context;
                  // @ts-ignore
                  if (parent?.method === 'stripe' && !value) {
                    return 'Stripe donation modal title is required for Stripe payment method';
                  }
                  return true;
                }),
            },
            // Vipps-specific fields
            {
              name: 'vipps_title',
              type: 'string',
              title: 'Vipps Title',
              description: 'Add the title to be displayed for Vipps payment',
              hidden: ({ parent }) => parent?.method !== 'vipps',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const { parent } = context;
                  // @ts-ignore
                  if (parent?.method === 'vipps' && !value) {
                    return 'Vipps title is required for Vipps payment method';
                  }
                  return true;
                }),
            },
            {
              name: 'vipps_message',
              type: 'string',
              title: 'Vipps Payment Message',
              description: 'Add a message to display the correct Vipps payment information',
              hidden: ({ parent }) => parent?.method !== 'vipps',
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const { parent } = context;
                  // @ts-ignore
                  if (parent?.method === 'vipps' && !value) {
                    return 'Vipps message is required for Vipps payment method';
                  }
                  return true;
                }),
            },
          ],
        },
      ],
      validation: (Rule) =>
        Rule.required()
          .unique()
          .custom((methods: PaymentMethod[] | undefined) => {
            if (!methods) return true;
            const methodValues = methods.map((m) => m.method);
            const uniqueMethods = new Set(methodValues);
            return methodValues.length === uniqueMethods.size ? true : 'Each payment method can only be selected once';
          }),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      country: 'country.code',
      methods: 'additionalPaymentMethods',
    } as Record<string, string>,
    prepare(selection: Record<string, any>) {
      const { title, country, methods = [] } = selection;

      return {
        title: String(title),
        subtitle: `${country} - Additional methods: ${Array.isArray(methods) ? methods.map((m: any) => m.method).join(', ') : ''}`,
      };
    },
  },
});
