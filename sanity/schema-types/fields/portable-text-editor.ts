import { defineArrayMember, defineType } from 'sanity';

// This field intentionally does not have a title. This is so that it can be set from the document where it is used.
export const portableTextEditor = defineType({
  name: 'portableTextEditor',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
    }),
  ],
});
