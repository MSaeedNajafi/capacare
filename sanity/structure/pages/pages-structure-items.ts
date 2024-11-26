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
          addPagesStructureItem(S, 'navigation', 'Navigation'),
          addPagesStructureItem(S, 'homepage', 'Homepage'),
          addPagesStructureItem(S, 'about', 'About'),
          addPagesStructureItem(S, 'news', 'News'),
          addPagesStructureItem(S, 'trainer', 'Trainer'),
          addPagesStructureItem(S, 'student', 'Student'),
          addPagesStructureItem(S, 'contact', 'Contact'),
          addPagesStructureItem(S, 'donate', 'Donate'),

          // First page builder page.
          addPagesStructureItem(S, 'home', 'Home'),
        ]),
    );
