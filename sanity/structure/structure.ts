import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import { BsGem, BsImage } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),
      addDocumentTypeListItem(S, 'sponsor', 'sponsors', BsGem),
      addDocumentTypeListItem(S, 'heroSection', 'Hero Sections', BsImage),
    ]);
