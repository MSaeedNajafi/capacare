import { defineArrayMember, defineField, defineType } from 'sanity';

export const page = defineType({
  name: 'page',
  type: 'document',
  title: 'Page',
  fields: [
    defineField({ name: 'title', type: 'string' }),
    defineField({
      name: 'pageBuilder',
      type: 'array',
      title: 'Page builder',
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
        defineArrayMember({
          name: 'newsSection',
          type: 'reference',
          to: [{ type: 'newsSection' }],
        }),
        defineArrayMember({
          name: 'formSection',
          type: 'reference',
          to: [{ type: 'formSection' }],
        }),
        defineArrayMember({
          name: 'gallerySection',
          type: 'reference',
          to: [{ type: 'gallerySection' }],
        }),
        defineArrayMember({
          name: 'tabsSection',
          type: 'reference',
          to: [{ type: 'tabsSection' }],
        }),
        defineArrayMember({
          name: 'informationCardSection',
          type: 'reference',
          to: [{ type: 'informationCardSection' }],
        }),
      ],
    }),
  ],
});
