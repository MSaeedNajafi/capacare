import { addDocumentTypeListItem } from '@/sanity-utils/add-document-type-list-item';
import { pagesStructureItems } from '@/sanity/structure/pages/pages-structure-items';
import {
  BsLayoutTextWindowReverse,
  BsNewspaper,
  BsList,
  BsCardHeading,
  BsFileText,
  BsPalette,
  BsViewList,
  BsBank,
  BsCollectionPlay,
  BsFiles,
  BsGrid,
} from 'react-icons/bs';
import { StructureBuilder } from 'sanity/structure';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      pagesStructureItems(S),
      addDocumentTypeListItem(S, 'page', 'Page builder', BsFiles),

      addDocumentTypeListItem(S, 'hero', 'Hero Sections', BsLayoutTextWindowReverse),
      addDocumentTypeListItem(S, 'heroSlide', 'Hero Items', BsLayoutTextWindowReverse),

      addDocumentTypeListItem(S, 'carousel', 'Carousel Sections', BsCollectionPlay),
      addDocumentTypeListItem(S, 'carouselItem', 'Carousel Items', BsCollectionPlay),

      addDocumentTypeListItem(S, 'newsSection', 'News Sections', BsNewspaper),
      addDocumentTypeListItem(S, 'newsArticle', 'News Items', BsNewspaper),

      addDocumentTypeListItem(S, 'formSection', 'Form Sections', BsFileText),

      addDocumentTypeListItem(S, 'gallerySection', 'Gallery Sections', BsPalette),
      addDocumentTypeListItem(S, 'galleryItem', 'Gallery Items', BsPalette),

      addDocumentTypeListItem(S, 'tabsSection', 'Tabs Sections', BsViewList),
      addDocumentTypeListItem(S, 'tabItem', 'Tab Items', BsViewList),

      addDocumentTypeListItem(S, 'informationCardSection', 'Information Cards Section', BsCardHeading),
      addDocumentTypeListItem(S, 'informationCard', 'Information Card Items', BsCardHeading),

      addDocumentTypeListItem(S, 'donateSection', 'Donate Sections', BsBank),

      addDocumentTypeListItem(S, 'countryDonorboxForm', 'Country specific Donorbox forms', BsBank),
      addDocumentTypeListItem(S, 'countryPaymentMethod', 'Country specific payment methods', BsBank),
      addDocumentTypeListItem(S, 'bankTransferDetails', 'Bank Transfer Details', BsBank),

      addDocumentTypeListItem(S, 'reportSection', 'Report Sections', BsList),
      addDocumentTypeListItem(S, 'report', 'Report items', BsList),

      addDocumentTypeListItem(S, 'footerBuilder', 'Footers', BsGrid),
    ]);
