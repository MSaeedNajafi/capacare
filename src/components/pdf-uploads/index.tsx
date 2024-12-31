'use client';

import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { FiUpload } from 'react-icons/fi';
import { set } from 'sanity';
import { Text } from '@sanity/ui';
import { Spinner } from '@nextui-org/react';
import type { SanityAssetDocument, SanityImageAssetDocument } from '@sanity/client';
import { frontendClient } from '@/lib/sanity/frontend-client';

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

const PdfUpload: React.FC<PdfUploadProps> = ({ onChange, onSetFieldValue, value }) => {
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    pdfUrl: null,
    pdfName: null,
    error: null,
    isGeneratingThumbnail: false,
    isUploading: false,
  });

  useEffect(() => {
    const loadExistingPdf = async () => {
      if (!value?.asset?._ref) return;

      try {
        const asset = (await frontendClient.getDocument(value.asset._ref)) as SanityAssetDocument;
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

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      setUploadState((prev) => ({ ...prev, error: 'No file selected.' }));
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      setUploadState((prev) => ({ ...prev, error: 'Only PDF files are allowed.' }));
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
      // Generate thumbnail
      const pdfBuffer = await selectedFile.arrayBuffer();
      const [firstPageImage] = await PdfToImg(pdfBuffer);

      // Prepare form data
      const formData = new FormData();
      formData.append('file', selectedFile);

      if (firstPageImage) {
        // Convert base64 to blob
        const response = await fetch(firstPageImage);
        const thumbnailBlob = await response.blob();
        formData.append('thumbnail', thumbnailBlob, `${selectedFile.name}-thumbnail.png`);
      }

      // Upload to API route
      const uploadResponse = await fetch('/api/upload-report-thumbnails', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const { pdf, thumbnail } = await uploadResponse.json();

      // Update Sanity references
      await Promise.all([
        onChange(
          set({
            _type: 'file',
            asset: { _ref: pdf._id },
          }),
        ),
        thumbnail &&
          onSetFieldValue('thumbnail', {
            _type: 'image',
            asset: { _ref: thumbnail._id },
          }),
      ]);

      setUploadState((prev) => ({
        ...prev,
        pdfUrl: pdf.url,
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

export default PdfUpload;
