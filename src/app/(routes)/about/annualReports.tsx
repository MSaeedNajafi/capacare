'use client';

import { AnnualReportItem } from '@/lib/common-types/annual-report-item';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import PdfToImg from 'pdftoimg-js/browser';

type AnnualReportsProps = {
  annualReports: AnnualReportItem[];
};

export const AnnualReports = ({ annualReports }: AnnualReportsProps) => {
  const [images, setImages] = useState<{ [key: string]: string[] }>({});

  const resizeImage = (base64: string, maxWidth: number, maxHeight: number): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const aspectRatio = img.width / img.height;
        if (img.width > img.height) {
          canvas.width = maxWidth;
          canvas.height = maxWidth / aspectRatio;
        } else {
          canvas.height = maxHeight;
          canvas.width = maxHeight * aspectRatio;
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 1)); // Adjust quality (0.7 = 70%)
      };
    });
  };

  useEffect(() => {
    const loadImages = async () => {
      const imagesMap: { [key: string]: string[] } = {};
      for (const report of annualReports) {
        const response = await fetch(report.pdfFile.asset.url);
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);

        // Resize each image to reduce its size
        const resizedImages = await Promise.all(
          pdfImages.map((image) => resizeImage(image, 200, 300)), // Example: Resize to 200x300
        );

        imagesMap[report.pdfFile.asset.url] = resizedImages;
      }
      setImages(imagesMap);
    };

    loadImages();
  }, [annualReports]);

  return (
    <div className="glex-row gap- flex flex-wrap gap-4">
      {annualReports.map((pdfData, index) => {
        const pdfImages = images[pdfData.pdfFile.asset.url] || [];
        return (
          <div key={index}>
            <Link href={pdfData.pdfFile.asset.url}>
              {pdfImages.length > 0 ? (
                <img
                  src={pdfImages[0]} // Display the first (resized) page as an image
                  alt={`PDF Page ${index + 1}`}
                  width={200} // Ensure consistency with resized dimensions
                />
              ) : (
                <p>Loading...</p>
              )}
            </Link>
          </div>
        );
      })}
    </div>
  );
};
