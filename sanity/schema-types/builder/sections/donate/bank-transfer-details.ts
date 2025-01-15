import { BsGem } from 'react-icons/bs';
import { defineField, defineType } from 'sanity';

export const bankTransferDetails = defineType({
  name: 'bankTransferDetails',
  type: 'document',
  description: 'Use this functionality to create a bank transfer detail card. The bank transfer details will appear on the Donate page.',
  icon: BsGem,
  fields: [
    defineField({
      name: 'detailsTitle',
      type: 'string',
      title: 'Details Title',
      description: 'The title of the bank transfer details item.',
    }),
    defineField({
      name: 'detailsCountryCode',
      type: 'string',
      title: 'Country Code',
      description: 'The two letter country code. (NO for Norway)',
      validation: (Rule) => Rule.required().length(2).uppercase(),
    }),
    defineField({
      name: 'accountNumber',
      type: 'string',
      title: 'Account Number',
      description: 'The account number of the bank transfer details item.',
    }),
    defineField({
      name: 'iban',
      type: 'string',
      title: 'IBAN',
      description: 'The IBAN of the bank transfer details item.',
    }),
    defineField({
      name: 'bic',
      type: 'string',
      title: 'BIC (Swift)',
      description: 'The BIC (Swift) of the bank transfer details item.',
    }),
  ],
  preview: {
    select: {
      title: 'detailsTitle',
    },
    prepare({ title }) {
      return {
        title,
      };
    },
  },
});
