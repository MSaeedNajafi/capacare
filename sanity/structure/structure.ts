import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import { BsGem, BsImage, BsNewspaper } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),
      addDocumentTypeListItem(S, 'sponsor', 'sponsors', BsGem),
      addDocumentTypeListItem(S, 'galleryItem', 'Gallery items', BsGem),
      addDocumentTypeListItem(S, 'heroSection', 'Hero Sections', BsImage),
      addDocumentTypeListItem(S, 'form', 'Custom Forms', BsNewspaper),
      addDocumentTypeListItem(S, 'bankTransferDetails', 'Bank Transfer Details', BsNewspaper),

      // Page Builder
      addDocumentTypeListItem(S, 'page', 'Page builder', BsImage),

      addDocumentTypeListItem(S, 'hero', 'Heroes', BsImage),
      addDocumentTypeListItem(S, 'heroSlide', 'Hero Slides', BsImage),

      addDocumentTypeListItem(S, 'carousel', 'Carousels', BsImage),
      addDocumentTypeListItem(S, 'carouselItem', 'Carousel items', BsImage),

      addDocumentTypeListItem(S, 'newsSection', 'News Section', BsImage),
      addDocumentTypeListItem(S, 'newsArticle', 'News Articles', BsNewspaper),

      addDocumentTypeListItem(S, 'formSection', 'Form Section', BsImage),

      addDocumentTypeListItem(S, 'gallerySection', 'Gallery Section', BsImage),

      addDocumentTypeListItem(S, 'tabsSection', 'Tabs Section', BsImage),
      addDocumentTypeListItem(S, 'tabItem', 'Tab Items', BsImage),

      addDocumentTypeListItem(S, 'informationCardSection', 'Information Cards Section', BsImage),
      addDocumentTypeListItem(S, 'informationCard', 'Information Cards', BsImage),
    ]);
