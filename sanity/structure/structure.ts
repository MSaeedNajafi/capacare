import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import { BsGem, BsImage, BsNewspaper } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),

      // Page Builder
      addDocumentTypeListItem(S, 'page', 'Page builder', BsImage),

      addDocumentTypeListItem(S, 'hero', 'Heroe Sections', BsImage),
      addDocumentTypeListItem(S, 'heroSlide', 'Hero Slides', BsImage),

      addDocumentTypeListItem(S, 'carousel', 'Carousel Sections', BsImage),
      addDocumentTypeListItem(S, 'carouselItem', 'Carousel items', BsImage),

      addDocumentTypeListItem(S, 'newsSection', 'News Sections', BsImage),
      addDocumentTypeListItem(S, 'newsArticle', 'News Articles', BsNewspaper),

      addDocumentTypeListItem(S, 'formSection', 'Form Sections', BsImage),

      addDocumentTypeListItem(S, 'gallerySection', 'Gallery Sections', BsImage),
      addDocumentTypeListItem(S, 'galleryItem', 'Gallery items', BsGem),

      addDocumentTypeListItem(S, 'tabsSection', 'Tabs Sections', BsImage),
      addDocumentTypeListItem(S, 'tabItem', 'Tab Items', BsImage),

      addDocumentTypeListItem(S, 'informationCardSection', 'Information Cards Section', BsImage),
      addDocumentTypeListItem(S, 'informationCard', 'Information Cards', BsImage),

      addDocumentTypeListItem(S, 'bankTransferDetails', 'Bank Transfer Details', BsNewspaper),
    ]);
