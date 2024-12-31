'use client';

import { ReportItem } from '@/lib/common-types/report-item';
import React from 'react';
import { Text } from '@/components/common/text';
import Image from 'next/image';
import { getUrlForSanityImage } from '@/utils/get-sanity-image-url/get-sanity-image-url';

type ReportsProps = {
  reports: ReportItem[];
};

export const ReportSection = ({ reports }: ReportsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start">
      {reports?.map((pdfData) => {
        const imageBuilder = getUrlForSanityImage(pdfData.thumbnail);

        if (!imageBuilder) return null;
        const imageUrl = imageBuilder.url();
        const pdfUrl = pdfData?.pdfFile?.asset.url ?? '';

        return (
          <div key={pdfData._id} className="flex flex-col">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="text-inherit no-underline">
              <Text variant="p">{pdfData.pdfTitle}</Text>
              <div className="relative h-[300px] w-52 overflow-hidden bg-gray-100">
                <Image
                  src={imageUrl}
                  alt={`Thumbnail for ${pdfData.pdfTitle}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 208px"
                  className="object-cover transition-opacity duration-300"
                  quality={90}
                />
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );
};
