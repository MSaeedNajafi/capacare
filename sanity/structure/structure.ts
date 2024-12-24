import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import { BsGem, BsImage, BsNewspaper, BsList } from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),

      // Page Builder
      addDocumentTypeListItem(S, 'page', 'Page builder', BsImage),

      addDocumentTypeListItem(S, 'hero', 'Hero Sections', BsImage),
      addDocumentTypeListItem(S, 'heroSlide', 'Hero Items', BsImage),

      addDocumentTypeListItem(S, 'carousel', 'Carousel Sections', BsImage),
      addDocumentTypeListItem(S, 'carouselItem', 'Carousel Items', BsImage),

      addDocumentTypeListItem(S, 'newsSection', 'News Sections', BsImage),
      addDocumentTypeListItem(S, 'newsArticle', 'News Items', BsNewspaper),

      addDocumentTypeListItem(S, 'formSection', 'Form Sections', BsImage),

      addDocumentTypeListItem(S, 'gallerySection', 'Gallery Sections', BsImage),
      addDocumentTypeListItem(S, 'galleryItem', 'Gallery Items', BsGem),

      addDocumentTypeListItem(S, 'tabsSection', 'Tabs Sections', BsImage),
      addDocumentTypeListItem(S, 'tabItem', 'Tab Items', BsImage),

      addDocumentTypeListItem(S, 'informationCardSection', 'Information Cards Section', BsImage),
      addDocumentTypeListItem(S, 'informationCard', 'Information Card Items', BsImage),

      addDocumentTypeListItem(S, 'bankTransferDetails', 'Bank Transfer Details', BsNewspaper),

      addDocumentTypeListItem(S, 'annualReport', 'Annual Report', BsList),
      addDocumentTypeListItem(S, 'annualReportSection', 'annual Report Section', BsList),
    ]);
