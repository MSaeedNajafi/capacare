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
    // TODO: Remove eventually, left here for testing purposes.
    defineField({
      name: 'portableTextTest',
      title: 'Portable Text Test',
      type: 'portableTextEditor',
      description: 'This is a test of the portable text editor.',
    }),
  ],
});
