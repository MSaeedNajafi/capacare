import { defineField, defineType } from 'sanity';

export const contact = defineType({
  name: 'contact',
  type: 'document',
  title: 'Contact',
  description: 'Configure the contact page of the website.',
  fields: [
    defineField({
      type: 'string',
      name: 'contactTitle',
      title: 'Contact Section title',
      description: 'Here comes the title for the Contact Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'contactSubtitle',
      title: 'Contact Section Subtitle',
      description: 'Here comes the subtitle for the Contact Section.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      type: 'accessibleImage',
      title: 'Featured Image',
      description: 'Select featured image for contact page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'contactForm',
      title: 'Contact Form',
      type: 'reference',
      description: 'Select the contact form to display on this page',
      to: [{ type: 'form' }],
    }),
  ],
  preview: {
    select: {
      title: 'contactTitle',
      subtitle: 'contactSubtitle',
    },
  },
});
