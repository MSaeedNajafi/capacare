// TODO:AP - Investigate how to convert the home page into an array with references to heroSection, sponsorsSection, blogSection, etc.
import { defineField, defineType } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  type: 'document',
  title: 'Homepage',
  description: 'Configure the homepage of the website.',
  groups: [
    { title: 'Hero Section', name: 'heroGroup' },
    { title: 'Sponsors Section', name: 'sponsorsGroup' },
    { title: 'News Article Section', name: 'newsGroup' },
  ],
  fields: [
    defineField({
      name: 'heroSection',
      type: 'reference',
      title: 'Hero Section',
      description: 'Select a hero section from your pre-configured hero sections to display on the homepage.',
      to: [{ type: 'heroSection' }],
      options: {
        disableNew: true,
      },
      group: 'heroGroup',
    }),
    defineField({
      type: 'string',
      name: 'sponsorSectionTitle',
      title: 'Sponsor Section title',
      description: 'Here comes the title for the Sponsors Section.',
      validation: (Rule) => Rule.required(),
      group: 'sponsorsGroup',
    }),
    defineField({
      type: 'string',
      name: 'sponsorSectionSubtitle',
      title: 'Sponsor Section Subtitle',
      description: 'Here comes the subtitle for the Sponsors Section.',
      validation: (Rule) => Rule.required(),
      group: 'sponsorsGroup',
    }),
    defineField({
      name: 'sponsors',
      type: 'array',
      title: 'Sponsors',
      description:
        'Add sponsors to the homepage. You can select any sponsor which has been created using the Sponsors interface. You can choose the order by reordering the list. Only published sponsors will show up in the list.',
      of: [{ type: 'reference', to: [{ type: 'sponsor' }] }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.unique().min(2),
      group: 'sponsorsGroup',
    }),
    defineField({
      type: 'string',
      name: 'newsSectionTitle',
      title: 'News Section Title',
      description: 'Here comes the title for the News Section.',
      validation: (Rule) => Rule.required(),
      group: 'newsGroup',
    }),
    defineField({
      type: 'string',
      name: 'newsSectionSubtitle',
      title: 'News Section Subtitle',
      description: 'Here comes the subtitle for the News Section.',
      validation: (Rule) => Rule.required(),
      group: 'newsGroup',
    }),
    defineField({
      name: 'news',
      type: 'array',
      title: 'News',
      description:
        'Add News articles to the homepage. You can select any news article which has been created using the News article interface. You can choose the order by reordering the list. Only published news articles will show up in the list.',
      of: [{ type: 'reference', to: [{ type: 'newsArticle' }] }],
      options: {
        sortable: true,
      },
      validation: (Rule) => Rule.required().unique().length(3),
      group: 'newsGroup',
    }),
    // TODO: Remove eventually, left here for testing purposes.
    defineField({
      name: 'portableTextTest',
      title: 'Portable Text Test',
      type: 'portableTextEditor',
      description: 'This is a test of the portable text editor.',
    }),
  ],
});
