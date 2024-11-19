// TODO:AP - Investigate how to convert the home page into an array with references to heroSection, sponsorsSection, blogSection, etc.
import { defineArrayMember, defineField, defineType } from 'sanity';

export const home = defineType({
  name: 'home',
  type: 'document',
  title: 'Home',
  description: 'Configure the homepage of the website.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'The title of the page.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'array',
      title: 'Page Builder',
      description: 'Build your homepage by adding and arranging content sections',
      of: [
        defineArrayMember({
          name: 'hero',
          type: 'reference',
          to: [{ type: 'hero' }],
        }),
        defineArrayMember({
          name: 'carousel',
          type: 'reference',
          to: [{ type: 'carousel' }],
        }),
        // defineArrayMember({
        //   name: 'news',
        //   type: 'reference',
        //   to: [{ type: 'news' }]
        // })
      ],
    }),
  ],
});
