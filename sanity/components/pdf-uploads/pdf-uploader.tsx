'use client';

import React, { useState, useEffect } from 'react';
import { FiUpload } from 'react-icons/fi';
import { set } from 'sanity';
import { Text } from '@sanity/ui';
import { Spinner } from '@nextui-org/react';
import type { SanityAssetDocument } from '@sanity/client';
import { useClient } from 'sanity';
import { pdfjsLib } from '@/lib/utils/pdfjs-setup';

// Keep your existing interfaces
interface PdfUploadProps {
  onChange: (patch: any) => void;
  onSetFieldValue: (field: string, value: any) => void;
  value?: {
    asset?: { _ref: string };
    _type?: string;
  };
}

interface UploadState {
  file: File | null;
  pdfUrl: string | null;
  pdfName: string | null;
  error: string | null;
  isGeneratingThumbnail: boolean;
  isUploading: boolean;
}

// New function to generate thumbnail using PDF.js
async function generatePDFThumbnail(pdfBuffer: ArrayBuffer): Promise<string> {
  try {
    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument(pdfBuffer);
    const pdf = await loadingTask.promise;

    // Get the first page
    const page = await pdf.getPage(1);

    // Calculate dimensions for a reasonable thumbnail size
    const viewport = page.getViewport({ scale: 1.0 });
    const desiredWidth = 800; // You can adjust this value
    const scale = desiredWidth / viewport.width;
    const scaledViewport = page.getViewport({ scale });

    // Create canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
      throw new Error('Failed to get canvas context');
    }

    // Set canvas dimensions
    canvas.width = scaledViewport.width;
    canvas.height = scaledViewport.height;

    // Render the PDF page
    const renderContext = {
      canvasContext: context,
      viewport: scaledViewport,
    };

    await page.render(renderContext).promise;

    // Convert to image
    const thumbnail = canvas.toDataURL('image/png');

    // Clean up
    canvas.remove();
    await pdf.destroy();

    return thumbnail;
  } catch (error) {
    console.error('Error generating PDF thumbnail:', error);
    throw error;
  }
}

export const PdfUpload = ({ onChange, onSetFieldValue, value }: PdfUploadProps) => {
  // Keep your existing state setup
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    pdfUrl: null,
    pdfName: null,
    error: null,
    isGeneratingThumbnail: false,
    isUploading: false,
  });
  const client = useClient();

  // Keep your existing useEffect for loading PDFs
  useEffect(() => {
    const loadExistingPdf = async () => {
      if (!value?.asset?._ref) return;

      try {
        const asset = (await client.getDocument(value.asset._ref)) as SanityAssetDocument;
        if (asset) {
          setUploadState((prev) => ({
            ...prev,
            pdfUrl: asset.url,
            pdfName: asset.originalFilename || 'Untitled PDF',
          }));
        }
      } catch (error) {
        console.error('Error loading existing PDF:', error);
        setUploadState((prev) => ({
          ...prev,
          error: 'Error loading existing PDF',
        }));
      }
    };

    loadExistingPdf();
  }, [value]);

  // Updated file change handler using PDF.js
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    // Keep your existing file validation
    if (!selectedFile) {
      setUploadState((prev) => ({ ...prev, error: 'No file selected.' }));
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      setUploadState((prev) => ({ ...prev, error: 'Only PDF files are allowed.' }));
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setUploadState((prev) => ({
        ...prev,
        error: 'File size exceeds limit of 10MB',
      }));
      return;
    }

    setUploadState((prev) => ({
      ...prev,
      file: selectedFile,
      error: null,
      isGeneratingThumbnail: true,
      isUploading: true,
    }));

    try {
      // Generate thumbnail using PDF.js
      const pdfBuffer = await selectedFile.arrayBuffer();
      const thumbnailDataUrl = await generatePDFThumbnail(pdfBuffer);

      // Convert thumbnail data URL to blob
      const response = await fetch(thumbnailDataUrl);
      const thumbnailBlob = await response.blob();

      // Upload PDF and thumbnail to Sanity
      const [pdfAsset, thumbnailAsset] = await Promise.all([
        client.assets.upload('file', selectedFile, {
          filename: selectedFile.name,
          contentType: 'application/pdf',
        }),
        client.assets.upload('image', thumbnailBlob, {
          filename: `${selectedFile.name}-thumbnail.png`,
          contentType: 'image/png',
        }),
      ]);

      // Update Sanity references
      await Promise.all([
        onChange(
          set({
            _type: 'file',
            asset: { _ref: pdfAsset._id },
          }),
        ),
        onSetFieldValue('thumbnail', {
          _type: 'image',
          asset: { _ref: thumbnailAsset._id },
        }),
      ]);

      setUploadState((prev) => ({
        ...prev,
        pdfUrl: pdfAsset.url,
        pdfName: selectedFile.name,
        isGeneratingThumbnail: false,
        isUploading: false,
      }));
    } catch (err: unknown) {
      console.error('Upload error:', err);
      setUploadState((prev) => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Failed to upload PDF. Please try again.',
        isGeneratingThumbnail: false,
        isUploading: false,
      }));
    }
  };

  // Keep your existing render code
  return (
    <div className="space-y-2">
      <div className="flex items-center rounded-md border border-[#555c75]">
        <label htmlFor="pdf-upload-input" className="flex cursor-pointer items-center border-r border-[#555c75] px-4 py-2 text-white">
          <FiUpload className="mr-2" />
          <span>{uploadState.file || uploadState.pdfUrl ? 'Change PDF' : 'Upload PDF'}</span>
        </label>

        <div className="flex flex-1 items-center px-4 py-2">
          <div className="flex-1">
            <Text>{uploadState.pdfName || uploadState.file?.name || 'No file selected'}</Text>
          </div>
          {(uploadState.isGeneratingThumbnail || uploadState.isUploading) && (
            <div className="flex items-center space-x-2">
              <Spinner size="sm" color="primary" />
              <span className="text-sm text-gray-400">{uploadState.isGeneratingThumbnail ? 'Generating thumbnail...' : 'Uploading...'}</span>
            </div>
          )}
        </div>
      </div>

      <input type="file" id="pdf-upload-input" accept=".pdf" onChange={handleFileChange} className="hidden" />

      {uploadState.error && <p className="text-sm text-red-500">{uploadState.error}</p>}
    </div>
  );
};
