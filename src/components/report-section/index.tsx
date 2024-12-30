'use client';

import { ReportItem } from '@/lib/common-types/report-item';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { Text } from '@/components/common/text';
import Image from 'next/image';

type ReportsProps = {
  reports: ReportItem[];
};

export const ReportSection = ({ reports }: ReportsProps) => {
  const [images, setImages] = useState<{ [key: string]: string[] }>({});

  useEffect(() => {
    console.log('REPORTS ', reports);

    const loadImages = async () => {
      const imagesMap: { [key: string]: string[] } = {};
      for (const report of reports) {
        const response = await fetch(report.pdfFile.asset.url);
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);
        imagesMap[report.pdfFile.asset.url] = pdfImages;
      }
      setImages(imagesMap);
    };

    loadImages();
  }, [reports]);

  return (
    <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start">
      {/*{reports &&*/}
      {/*  reports.map((pdfData, index) => {*/}
      {/*    const pdfImages = images[pdfData.pdfFile?.asset?.url] || [];*/}
      {/*    const thumbnailUrl = pdfData.thumbnail?.asset?.url;*/}
      {/*    // console.log('thumbnailUrl:', thumbnailUrl);*/}
      {/*    // console.log('pdfImages[0]:', pdfImages[0]);*/}
      {/*    return (*/}
      {/*      <div key={index} className="flex flex-col">*/}
      {/*        <Link href={pdfData?.pdfFile?.asset.url ?? ''}>*/}
      {/*          <Text variant="p">{pdfData.pdfTitle}</Text>*/}
      {/*          /!* {thumbnailUrl ? (*/}
      {/*            <Image src={thumbnailUrl} alt={`Thumbnail for ${pdfData.pdfTitle}`} width={200} height={300} className="w-full md:w-52" />*/}
      {/*          ) : (*/}
      {/*            <Image src={pdfImages[0]} alt={`PDF Page ${index + 1}`} width={200} height={300} className="w-full md:w-52" />*/}
      {/*          )} *!/*/}
      {/*          <Image*/}
      {/*            src={thumbnailUrl || pdfImages[0] || '/path/to/fallback-image.jpg'}*/}
      {/*            alt={`PDF Page ${index + 1}`}*/}
      {/*            width={200}*/}
      {/*            height={300}*/}
      {/*            className="w-full md:w-52"*/}
      {/*          />*/}
      {/*        </Link>*/}
      {/*      </div>*/}
      {/*    );*/}
      {/*  })}*/}
    </div>
  );
};
