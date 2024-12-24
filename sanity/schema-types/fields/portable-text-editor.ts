import { defineArrayMember, defineType } from 'sanity';
import { BlockquotePreview } from '@/sanity/components/blockquote-preview';

export const portableTextEditor = defineType({
  name: 'portableTextEditor',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        /**
         * Allowing rendering of h1 elements risks breaking page layout and SEO
         * Hence h1 tags are renderer as h2
         */
        { title: 'H1', value: 'h2' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'H5', value: 'h5' },
        { title: 'H6', value: 'h6' },
        { title: 'Quote', value: 'blockquote', component: BlockquotePreview },
        { title: 'Line Separator', value: 'separator' },
      ],
      lists: [{ title: 'Bullet', value: 'bullet' }],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Underline', value: 'underline' },
        ],
      },
    }),
    defineArrayMember({
      type: 'spacing',
    }),
    defineArrayMember({
      type: 'iconItem',
    }),
    defineArrayMember({
      type: 'accessibleImage',
    }),
    defineArrayMember({
      name: 'contentWrapper',
      type: 'object',
      title: 'Content Wrapper',
      fields: [
        {
          name: 'content',
          type: 'array',
          title: 'Content',
          of: [
            {
              type: 'block',
              styles: [
                { title: 'Normal', value: 'normal' },
                { title: 'H2', value: 'h2' },
                { title: 'H3', value: 'h3' },
                { title: 'H4', value: 'h4' },
                { title: 'H5', value: 'h5' },
                { title: 'H6', value: 'h6' },
                { title: 'Line Separator', value: 'separator' },
              ],
              lists: [{ title: 'Bullet', value: 'bullet' }],
              marks: {
                decorators: [
                  { title: 'Strong', value: 'strong' },
                  { title: 'Emphasis', value: 'em' },
                  { title: 'Underline', value: 'underline' },
                ],
              },
            },
          ],
        },
      ],
    }),
  ],
});
