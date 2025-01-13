import { defineType } from 'sanity';

export const stripeSuccessPage = defineType({
  name: 'stripe-success-page',
  description: 'The user gets redirected to the Stripe Success page after making a successful donation with Stripe',
  title: 'Success Page',
  type: 'document',
  fields: [
    {
      name: 'states',
      title: 'States',
      description: 'Configure the different states that can be shown to users (success, error)',
      type: 'object',
      fields: [
        {
          name: 'error',
          title: 'Error State',
          description: 'Content shown when there is an error processing the donation',
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              description: 'Main heading shown when an error occurs (e.g., "Something went wrong")',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              description: 'Detailed message explaining what went wrong and what the user should do next',
              type: 'text',
              validation: (Rule) => Rule.required(),
            },
          ],
        },
        {
          name: 'success',
          title: 'Success State',
          description: 'Content shown when the donation is successfully processed',
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              description: 'Main heading shown after successful donation (e.g., "Thank you for your support")',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Description',
              description: 'Message thanking the donor and explaining what happens next',
              type: 'text',
            },
            {
              name: 'emailPrefix',
              title: 'Email Prefix Text',
              description:
                'Optional. Emails are sent by Stripe. This field should only be filled if Stripe has been configured to email the donor (Which is recommended). Text shown before displaying the donor\'s email address (e.g., "Confirmation sent to:")',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'button',
      title: 'Button',
      description: 'Configure the text for action buttons on the page',
      type: 'object',
      fields: [
        {
          name: 'home',
          title: 'Home Button Text',
          description: 'Text displayed on the button that returns users to the homepage (e.g., "Return to Homepage")',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
    },
  ],
});
