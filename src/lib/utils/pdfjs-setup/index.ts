import * as pdfjsLib from 'pdfjs-dist';

if (typeof window !== 'undefined') {
  // The modern PDF.js uses ES modules (.mjs files)
  // The CDN path needs to match this new structure
  const workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.mjs`;
  pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
}

export { pdfjsLib };
