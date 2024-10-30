import { defineArrayMember, defineType } from 'sanity';
import { BlockquotePreview } from '@/sanity/components/blockquote-preview';

// This field intentionally does not have a title. This is so that it can be set from the document where it is used.
export const portableTextEditor = defineType({
  name: 'portableTextEditor',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        // TODO: Consider removing H1 from the editor to avoid any potential semantic issues.
        { title: 'H1', value: 'h1' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'H5', value: 'h5' },
        { title: 'H6', value: 'h6' },
        {
          title: 'Quote',
          value: 'blockquote',
          component: BlockquotePreview,
        },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Underline', value: 'underline' },
        ],
      },
    }),
    defineArrayMember({
      type: 'accessibleImage',
    }),
  ],
});
