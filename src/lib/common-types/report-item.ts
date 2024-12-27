export type ReportItem = {
  _id: string;
  pdfTitle: string;
  pdfFile: {
    asset: {
      url: string;
    };
  };
  thumbnail: {
    asset: {
      url: string;
    };
  };
};
