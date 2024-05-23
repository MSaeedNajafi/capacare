import { StructureBuilder } from 'sanity/structure';

export const deskStructure = (S: StructureBuilder) =>
  S.list()
    .id('content')
    .title('Content')
    .items([
      S.listItem()
        .title('Homepage')
        .child(S.editor().id('homepage').title('Homepage').schemaType('homepage').views([S.view.form()])),
      S.listItem()
        .title('About')
        .child(S.editor().id('about').title('About').schemaType('about').views([S.view.form()])),
    ]);
