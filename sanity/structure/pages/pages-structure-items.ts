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
          addPagesStructureItem(S, 'homepage', 'Homepage'),
          addPagesStructureItem(S, 'news', 'News'),
          addPagesStructureItem(S, 'gallery', 'Gallery'),
          addPagesStructureItem(S, 'contact', 'Contact'),
        ]),
    );
