export type ReportItem = {
  _id: string;
  pdfTitle: string;
  pdfFile: SanityFileAsset;
  thumbnail: any;
};

type SanityFileAsset = {
  asset: {
    url: string;
  };
};
