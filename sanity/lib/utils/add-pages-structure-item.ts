import { capitalize } from '@/lib/utils/capitalize/capitalize';
import { StructureBuilder } from 'sanity/structure';

export const addPagesStructureItem = (S: StructureBuilder, documentSchema: string, formViewTitle?: string) => {
  return S.listItem()
    .id(documentSchema)
    .title(capitalize(documentSchema))
    .child(
      S.document()
        .schemaType(documentSchema)
        .documentId(documentSchema)
        .title(formViewTitle || ''),
    );
};
