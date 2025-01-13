/**
 * ReportSection Component - A responsive grid layout for displaying PDF reports with thumbnails
 * Features:
 * - Server-side rendering compatible with Next.js
 * - Responsive grid layout with flex-wrap
 * - Optimized image loading with next/image
 * - External PDF linking capability
 * - Accessibility features for screen readers
 * - Mobile-first design approach
 * - Sanity.io image integration
 * - Lazy loading of images
 *
 * @component
 * @prop {ReportItem[]} reports - Array of report objects containing PDF and thumbnail information
 * @prop {Object} ReportItem - The structure of each report item
 *   - _id: Unique identifier for the report
 *   - pdfTitle: Display title for the report
 *   - thumbnail: Sanity.io image reference
 *   - pdfFile: Object containing PDF file information
 *     - asset: Object containing URL for the PDF file
 */

'use client';

import { ReportItem } from '@/lib/common-types/report-item';
import React from 'react';
import { Text } from '@/components/common/text';
import Image from 'next/image';
import { getUrlForSanityImage } from '@/lib/utils/get-sanity-image-url/get-sanity-image-url';

type ReportsProps = {
  reports: ReportItem[];
};

export const ReportSection = ({ reports }: ReportsProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:flex-row md:justify-start" data-testid="report-section-container">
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
