import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { FiUpload } from 'react-icons/fi';
import { client } from '@/lib/sanity/client';
import { set } from 'sanity';
import { Text } from '@sanity/ui';
import { Spinner } from '@nextui-org/react';
import type { SanityAssetDocument, SanityImageAssetDocument } from '@sanity/client';

interface PdfUploadProps {
  onChange: (patch: any) => void;
  onSetFieldValue: (field: string, value: any) => void;
  value?: {
    asset?: { _ref: string };
    _type?: string;
  };
}

const uploadToSanity = async (
  type: 'file' | 'image',
  data: File | Buffer,
  filename: string,
  contentType: string,
): Promise<SanityAssetDocument | SanityImageAssetDocument> => {
  try {
    return await client.assets.upload(type, data, { filename, contentType });
  } catch (error) {
    console.error(`Sanity ${type} upload error:`, error);
    throw new Error(`Failed to upload ${type}`);
  }
};

const PdfUpload: React.FC<PdfUploadProps> = ({ onChange, onSetFieldValue, value }) => {
  const [uploadState, setUploadState] = useState({
    file: null as File | null,
    pdfUrl: null as string | null,
    pdfName: null as string | null,
    error: null as string | null,
    isGeneratingThumbnail: false,
  });

  // Load existing PDF if available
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
    }));

    try {
      // Upload PDF
      const uploadedPdf = await uploadToSanity('file', selectedFile, selectedFile.name, 'application/pdf');

      // Generate and upload thumbnail
      try {
        const pdfBuffer = await selectedFile.arrayBuffer();
        const [firstPageImage] = await PdfToImg(pdfBuffer);

        if (firstPageImage) {
          const base64Data = firstPageImage.split(',')[1];
          const imageBuffer = Buffer.from(base64Data, 'base64');
          const thumbnailAsset = (await uploadToSanity(
            'image',
            imageBuffer,
            `${selectedFile.name}-thumbnail.png`,
            'image/png',
          )) as SanityImageAssetDocument;

          // Update both PDF and thumbnail references
          await Promise.all([
            onChange(
              set({
                _type: 'file',
                asset: { _ref: uploadedPdf._id },
              }),
            ),
            onSetFieldValue('thumbnail', {
              _type: 'image',
              asset: { _ref: thumbnailAsset._id },
            }),
          ]);
        }
      } catch (thumbnailError) {
        console.error('Thumbnail generation failed:', thumbnailError);
        // Still update PDF reference even if thumbnail fails
        await onChange(
          set({
            _type: 'file',
            asset: { _ref: uploadedPdf._id },
          }),
        );
      }

      setUploadState((prev) => ({
        ...prev,
        pdfUrl: uploadedPdf.url,
        pdfName: selectedFile.name,
        isGeneratingThumbnail: false,
      }));
    } catch (error) {
      setUploadState((prev) => ({
        ...prev,
        error: 'Failed to upload PDF. Please try again.',
        isGeneratingThumbnail: false,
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
          {uploadState.isGeneratingThumbnail && (
            <div className="flex items-center space-x-2">
              <Spinner size="sm" color="primary" />
              <span className="text-sm text-gray-400">Generating thumbnail...</span>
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
