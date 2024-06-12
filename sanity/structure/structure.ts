import { StructureBuilder } from 'sanity/structure';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([pagesStructureItems(S)]);
