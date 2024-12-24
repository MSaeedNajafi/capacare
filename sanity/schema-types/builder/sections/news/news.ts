import { defineField, defineType } from 'sanity';

export const newsSection = defineType({
  name: 'newsSection',
  type: 'document',
  title: 'News section',
  description: 'Configure the news section of the website.',
  groups: [
    { title: 'General', name: 'generalGroup' },
    { title: 'News', name: 'newsGroup' },
    { title: 'More News Options', name: 'moreNewsGroup' },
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
    defineField({
      name: 'showMoreArticles',
      type: 'boolean',
      title: 'Show More Articles',
      description: 'Enable to display additional articles in chronological order below the featured articles.',
      initialValue: false,
      group: 'moreNewsGroup',
    }),
    defineField({
      name: 'moreArticlesTitle',
      type: 'string',
      title: 'More Articles Title',
      description: 'The heading that appears above the additional articles section.',
      group: 'moreNewsGroup',
      hidden: ({ document }) => !document?.showMoreArticles,
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.showMoreArticles && !value) {
            return 'More Articles Title is required when Show More Articles is enabled';
          }
          return true;
        }),
    }),
  ],
  preview: {
    select: {
      title: 'previewTitle',
      subtitle: 'subtitle',
    },
  },
});
