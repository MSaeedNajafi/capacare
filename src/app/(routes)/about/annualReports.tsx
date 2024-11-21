'use client';

import { AnnualReportItem } from '@/lib/common-types/annual-report-item';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { Text } from '@/components/common/text';
import Image from 'next/image';
import { Skeleton } from '@nextui-org/react';

type AnnualReportsProps = {
  annualReports: AnnualReportItem[];
};

export const AnnualReports = ({ annualReports }: AnnualReportsProps) => {
  const [images, setImages] = useState<{ [key: string]: string[] }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadImages = async () => {
      const imagesMap: { [key: string]: string[] } = {};
      for (const report of annualReports) {
        const response = await fetch(report.pdfFile.asset.url);
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);
        imagesMap[report.pdfFile.asset.url] = pdfImages;
      }
      setImages(imagesMap);
      setLoading(false); // Mark as loaded when all images are fetched
    };

    loadImages();
  }, [annualReports]);

  if (loading) {
    const skeletonCount = annualReports.length;
    return (
      <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <div key={index} className="flex w-full flex-col gap-2 md:w-52 ">
            <Skeleton className="h-10 w-3/5 rounded-lg bg-slate-500" />
            <Skeleton className="h-96 w-full rounded-lg bg-slate-500 md:h-72 md:w-52" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start">
      {annualReports.map((pdfData, index) => {
        const pdfImages = images[pdfData.pdfFile.asset.url] || [];
        return (
          <div key={index} className="flex flex-col">
            <Link href={pdfData.pdfFile.asset.url}>
              <Text variant="h4">{pdfData.pdfTitle}</Text>
              <Image src={pdfImages[0]} alt={`PDF Page ${index + 1}`} width={200} height={300} className="w-full md:w-52" />
            </Link>
          </div>
        );
      })}
    </div>
  );
};
