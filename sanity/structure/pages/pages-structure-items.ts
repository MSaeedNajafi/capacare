import { addPagesStructureItem } from '@/sanity/lib/utils/add-pages-structure-item';
import { BsFiles } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const pagesStructureItems = (S: StructureBuilder) =>
  S.listItem()
    .id('pages')
    .title('Pages')
    .icon(BsFiles)
    .child(
      S.list()
        .title('Pages')
        .items([
          // For listing navigation links
          addPagesStructureItem(S, 'navigation', 'Navigation'),

          addPagesStructureItem(S, 'home', 'Home'),
          addPagesStructureItem(S, 'about', 'About'),
          addPagesStructureItem(S, 'gallery', 'Gallery'),
          addPagesStructureItem(S, 'news', 'News'),
          addPagesStructureItem(S, 'trainer', 'Trainer'),
          addPagesStructureItem(S, 'student', 'Student'),
          addPagesStructureItem(S, 'contact', 'Contact'),
          addPagesStructureItem(S, 'donate', 'Donate'),
          addPagesStructureItem(S, 'stripe-success-page', 'Stripe Success Page'),
          addPagesStructureItem(S, 'terms-of-service', 'Terms Of Service'),
          addPagesStructureItem(S, 'privacy-policy', 'Privacy Policy'),

          S.listItem().title('Footer').child(S.document().schemaType('siteFooter').documentId('siteFooter').title('Select Site Footer')),
        ]),
    );
