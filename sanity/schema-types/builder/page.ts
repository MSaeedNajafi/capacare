import { defineArrayMember, defineField, defineType } from 'sanity';

export const page = defineType({
  name: 'page',
  type: 'document',
  title: 'Page',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Page Builder Preview Title',
      description: 'The preview title wont be shown on the website. Use it to give the item a recognisable name here in Content management system.',
    }),
    defineField({
      name: 'pageBuilder',
      type: 'array',
      title: 'Page builder',
      description:
        'Each page consist of sections. The sections are organised on the page in the same order from top to bottom you can see here. You are free to remove and add sections as you see fit.',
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
        defineArrayMember({
          name: 'donateSection',
          type: 'reference',
          to: [{ type: 'donateSection' }],
        }),
        defineArrayMember({
          name: 'reportSection',
          type: 'reference',
          to: [{ type: 'reportSection' }],
        }),
      ],
    }),
  ],
});
