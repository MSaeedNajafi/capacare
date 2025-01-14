import { defineField, defineType } from 'sanity';

export const newsArticle = defineType({
  name: 'newsArticle',
  type: 'document',
  title: 'News Article',
  description: 'Use this functionality to create news articles which will be displayed on the website on the news page.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Article Title',
      description: 'The title of the news article.',
      validation: (Rule) => Rule.required().error('You must provide a title for the news article.'),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Article Subtitle',
      description: 'The subtitle of the news article.',
      validation: (Rule) => Rule.required().error('You must provide a title for the news article.'),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      description:
        'A brief description of the news article. This will show up just below the title on the article page. For any location of the website where article cards are displayed (for example, the home page), this will be used as the excerpt.',
      // TODO: Create a custom Sanity input component which shows the number of characters remaining.
      validation: (Rule) =>
        Rule.required()
          .error('You must provide a description for the news article. It must be at least 120 characters with a maximum of 180 characters.')
          .min(120)
          .max(180),
    }),
    defineField({
      name: 'featuredImage',
      type: 'accessibleImage',
      title: 'Featured Image',
      description: 'Select featured image for this article.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'authorName',
      type: 'string',
      title: 'Author Name',
      description: 'The name of the author of the news article. If left empty, "Capacare" be used as the author name.',
      initialValue: 'Capacare',
    }),
    defineField({
      name: 'authorAvatar',
      type: 'image',
      title: 'Author Avatar',
      description: 'The name of the author of the news article. If left empty, a default avatar icon will be used.',
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      title: 'Published At',
      description: 'The date and time when this article was published.',
      validation: (Rule) => Rule.required().error('You must set a publication date for the article.'),
      options: {
        dateFormat: 'DD-MM-YYYY',
        timeFormat: 'HH:mm',
        timeStep: 15,
      },
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      description:
        'This is what will be used in the URL to identify the news article. It should be unique. By default it will be the title separated by hyphens.',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required().error('You must generate a slug for the news article.'),
    }),
    // TODO: Implement block content field after working on block content ticket
    defineField({
      name: 'portableTextEditor',
      title: 'Article Content',
      description: 'Create the content of your article here.',
      type: 'portableTextEditor',
    }),
  ],
});
