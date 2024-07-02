import { capitalize } from '@/lib/utils/capitalize/capitalize';
import { IconType } from 'react-icons';
import { StructureBuilder } from 'sanity/structure';

export const addDocumentTypeListItem = (S: StructureBuilder, documentSchema: string, listTitle: string, icon: IconType) => {
  return S.listItem().id(documentSchema).title(capitalize(listTitle)).icon(icon).child(S.documentTypeList(documentSchema));
};
