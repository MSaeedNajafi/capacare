import { addPagesStructureItem } from '@/sanity/lib/utils/add-pages-structure-item';
import { BsFile } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const pagesStructureItems = (S: StructureBuilder) =>
  S.listItem()
    .id('pages')
    .title('Pages')
    .icon(BsFile)
    .child(
      S.list()
        .title('Pages')
        .items([addPagesStructureItem(S, 'homepage', 'Homepage')]),
    );
