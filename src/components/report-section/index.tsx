'use client';

import { ReportItem } from '@/lib/common-types/report-item';
import React from 'react';
import { Text } from '@/components/common/text';
import Image from 'next/image';
import { getUrlForSanityImage } from '@/utils/get-sanity-image-url/get-sanity-image-url';

// Update the type to reflect possible null/undefined state
type ReportsProps = {
  reports: ReportItem[] | null | undefined;
};

export const ReportSection = ({ reports }: ReportsProps) => {
  // Early return with fallback UI if no reports
  if (!reports || reports.length === 0) {
    return (
      <div className="flex justify-center p-4">
        <Text variant="p">No reports available at this time.</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start">
      {reports.map((pdfData) => {
        // Since we've checked for null/undefined above, we can safely remove the optional chaining
        const imageBuilder = getUrlForSanityImage(pdfData.thumbnail);
        if (!imageBuilder) return null;

        const imageUrl = imageBuilder.url();
        // Keep optional chaining for nested properties
        const pdfUrl = pdfData?.pdfFile?.asset.url ?? '';

        // Add validation for required data
        if (!imageUrl || !pdfUrl) return null;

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
