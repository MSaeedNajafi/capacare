import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { FiUpload } from 'react-icons/fi';
import { client } from '@/lib/sanity/client';
import { set } from 'sanity';
import { Text } from '@sanity/ui';
import { Spinner } from '@nextui-org/react';
import type { SanityAssetDocument, SanityImageAssetDocument } from '@sanity/client';

interface SanityReference {
  _ref: string;
  _type?: string;
}

interface SanityValue {
  asset?: SanityReference;
  _type?: string;
}

interface PdfUploadProps {
  onChange: (patch: any) => void;
  onSetFieldValue: (field: string, value: any) => void;
  value?: SanityValue;
}

interface UploadOptions {
  filename: string;
  contentType: string;
}

const uploadAssetToSanity = async (
  type: 'file' | 'image',
  data: File | Buffer,
  options: UploadOptions,
): Promise<SanityAssetDocument | SanityImageAssetDocument> => {
  try {
    const uploadedAsset = await client.assets.upload(type, data, options);
    return uploadedAsset;
  } catch (error) {
    console.error(`Sanity ${type} upload error:`, error);
    throw new Error(`Failed to upload ${type}`);
  }
};

const PdfUpload: React.FC<PdfUploadProps> = (props) => {
  const { onChange, value, onSetFieldValue } = props;

  const [file, setFile] = useState<File | null>(null);
  const [isThumbnailGenerating, setIsThumbnailGenerating] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfName, setPDFName] = useState<string | null>(null);

  const loadImages = async (pdfFile: File | string): Promise<void> => {
    try {
      setIsThumbnailGenerating(true);
    } catch (error) {
      console.error('Failed to generate PDF thumbnail:', error);
    } finally {
      setIsThumbnailGenerating(false);
    }
  };

  useEffect(() => {
    const loadExistingFile = async (): Promise<void> => {
      if (value?.asset?._ref) {
        try {
          const asset = (await client.getDocument(value.asset._ref)) as SanityAssetDocument;

          if (asset) {
            setPdfUrl(asset.url);
            setPDFName(asset.originalFilename || 'Untitled PDF');
            await loadImages(asset.url);
          }
        } catch (error) {
          console.error('Error loading existing PDF:', error);
        }
      }
    };

    loadExistingFile();
  }, [value]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      setUploadError('No file selected.');
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      setUploadError('Only PDF files are allowed.');
      return;
    }

    setUploadError(null);

    try {
      setFile(selectedFile);

      const uploadedPdf = await uploadAssetToSanity('file', selectedFile, {
        filename: selectedFile.name,
        contentType: 'application/pdf',
      });

      let thumbnailAsset: SanityImageAssetDocument | null = null;
      try {
        setIsThumbnailGenerating(true);
        const response = await fetch(URL.createObjectURL(selectedFile));
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);

        if (pdfImages.length > 0) {
          const base64Data = pdfImages[0].split(',')[1];
          const imageBuffer = Buffer.from(base64Data, 'base64');
          thumbnailAsset = (await uploadAssetToSanity('image', imageBuffer, {
            filename: `${selectedFile.name}-thumbnail.png`,
            contentType: 'image/png',
          })) as SanityImageAssetDocument;

          const patches = [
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
          ];

          await Promise.all(patches);
        }
      } catch (thumbnailError) {
        console.error('Failed to generate/upload thumbnail:', thumbnailError);
        onChange(
          set({
            _type: 'file',
            asset: { _ref: uploadedPdf._id },
          }),
        );
      } finally {
        setIsThumbnailGenerating(false);
      }

      setPdfUrl(uploadedPdf.url);
    } catch (error) {
      setUploadError('Failed to upload PDF. Please try again.');
    } finally {
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center rounded-md border border-[#555c75]">
        <label htmlFor="pdf-upload-input" className="flex cursor-pointer items-center border-r border-[#555c75] px-4 py-2 text-white">
          <FiUpload className="mr-2" />
          <span>{file || pdfUrl ? 'Change PDF' : 'Upload PDF'}</span>
        </label>

        <div className="flex flex-1 items-center px-4 py-2">
          <div className="flex-1">
            {pdfName ? <Text>{pdfName}</Text> : file && file.name ? <Text>{file.name}</Text> : <Text>No file selected</Text>}
          </div>
          {isThumbnailGenerating && (
            <div className="flex items-center space-x-2">
              <Spinner size="sm" color="primary" />
              <span className="text-sm text-gray-400">Generating thumbnail...</span>
            </div>
          )}
        </div>
      </div>
      <input type="file" id="pdf-upload-input" accept=".pdf" onChange={handleFileChange} className="hidden" />
      {uploadError && <p className="text-sm text-red-500">{uploadError}</p>}
    </div>
  );
};

export default PdfUpload;
