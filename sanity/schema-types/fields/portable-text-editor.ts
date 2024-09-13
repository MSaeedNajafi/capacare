import { defineArrayMember, defineType } from 'sanity';

// This field intentionally does not have a title. This is so that it can be set from the document where it is used.
// TODO:AP - Dissalow using H1 in the portable text editor to avoid semantic issues
// TODO:AP - Enable images in the portable text editor
// TODO:AP - Disable inline code blocks in the portable text editor.
export const portableTextEditor = defineType({
  name: 'portableTextEditor',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
    }),
    defineArrayMember({
      type: 'accessibleImage',
    }),
  ],
});
