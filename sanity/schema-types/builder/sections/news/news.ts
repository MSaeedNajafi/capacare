import { defineField, defineType } from 'sanity';

export const newsSection = defineType({
  name: 'newsSection',
  type: 'document',
  title: 'News section',
  description: 'Configure the news section of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'News', name: 'newsGroup' },
  ],
  fields: [
    defineField({
      name: 'previewTitle',
      type: 'string',
      title: 'Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'title',
      title: 'News section title',
      group: 'generalGroup',
      description: 'Here comes the title for the News page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      title: 'News section subtitle',
      group: 'generalGroup',
      description: 'Here comes the subtitle for the News page.',
      validation: (Rule) => Rule.required(),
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
      name: 'news',
      type: 'array',
      title: 'News',
      description:
        'Add News articles to the news section. You can select any news article which has been created using the News article interface. You can choose the order by reordering the list. Only published news articles will show up in the list.',
      of: [{ type: 'reference', to: [{ type: 'newsArticle' }] }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.required().unique().length(3),
      group: 'newsGroup',
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'subtitle',
    },
  },
});
