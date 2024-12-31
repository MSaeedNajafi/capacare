import * as pdfjsLib from 'pdfjs-dist';

if (typeof window !== 'undefined') {
  const loadWorker = async () => {
    try {
      const worker = await import('pdfjs-dist/build/pdf.worker.mjs');
      pdfjsLib.GlobalWorkerOptions.workerSrc = worker.default as string;
    } catch (error) {
      console.error('Failed to load PDF.js worker:', error);
    }
  };

  loadWorker();
}

export { pdfjsLib };
