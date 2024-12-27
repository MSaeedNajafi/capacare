import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { FiUpload } from 'react-icons/fi';
import { client } from '@/lib/sanity/client';
import { set, unset } from 'sanity';
import { Text } from '@sanity/ui';

const uploadPdfToSanity = async (file: File) => {
  try {
    const uploadedFile = await client.assets.upload('file', file, {
      // const handleOnSave = async(imageObj) => {
      //   console.log(imageObj, 'imageObj')
      //   const image = imageObj.imageBase64;
      //   setImageAsset(image);
      //   await client.assets.upload("image", image, {contentType: imageObj.mimeType, fileName: imageObj.fullName});
      //   closeImgEditor();
      // }
      filename: file.name,
      contentType: 'application/pdf',
    });
    // console.log('uploadedFile --> ', uploadedFile);
    return uploadedFile;
  } catch (error) {
    console.error('Sanity upload error:', error);
    throw new Error('Failed to upload PDF');
  }
};

const PdfUpload = (props: any) => {
  const { onChange, value } = props;

  const [file, setFile] = useState<File | null>(null);
  const [firstImage, setFirstImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfName, setPDFName] = useState<string | null>(null);
  // Function to generate the first page thumbnail
  const loadImages = async (pdfFile: File | string) => {
    try {
      const response = await fetch(typeof pdfFile === 'string' ? pdfFile : URL.createObjectURL(pdfFile));
      const pdfBuffer = await response.arrayBuffer();
      const pdfImages = await PdfToImg(pdfBuffer);

      if (pdfImages.length > 0) {
        setFirstImage(pdfImages[0]);
      }
    } catch (error) {
      console.error('Failed to generate PDF thumbnail:', error);
    }
  };

  // Load existing PDF asset on component mount
  useEffect(() => {
    const loadExistingFile = async () => {
      if (value?.asset?._ref) {
        try {
          const asset = await client.getDocument(value.asset._ref);

          if (asset) {
            setPdfUrl(asset.url);
            setPDFName(asset.originalFilename);
            await loadImages(asset.url);
          }
        } catch (error) {
          console.error('Error loading existing PDF:', error);
        }
      }
    };

    loadExistingFile();
  }, [value]);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setUploadError('No file selected.');
      return;
    }

    if (file.type !== 'application/pdf') {
      setUploadError('Only PDF files are allowed.');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      setFile(file);
      await loadImages(file); // Generate thumbnail from newly uploaded PDF
      const uploadedFile = await uploadPdfToSanity(file);
      setPdfUrl(uploadedFile.url);

      onChange(uploadedFile ? set({ _type: 'file', asset: { _ref: uploadedFile._id } }) : unset());
    } catch (error) {
      setUploadError('Failed to upload PDF. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <div className="mb-2 flex items-center rounded-md border border-[#555c75]">
        <label htmlFor="pdf-upload-input" className="flex cursor-pointer items-center border-r border-[#555c75] px-4 py-2 text-white">
          <FiUpload className="mr-2" />
          <span>{file || pdfUrl ? 'Change PDF' : 'Upload PDF'}</span>
        </label>

        <div className="flex-1 px-4 py-2 text-sm text-gray-600">
          <div className="flex-1 px-4 py-2 text-sm text-gray-600">
            {pdfName ? <Text>{pdfName}</Text> : file && file.name ? <Text>{file.name}</Text> : <Text>No file selected</Text>}
          </div>
        </div>
      </div>
      <input type="file" id="pdf-upload-input" accept=".pdf" onChange={handleFileChange} className="hidden" />
      <div className="mt-14  flex flex-col gap-3">
        <Text style={{ fontSize: '0.8125rem', fontWeight: 'bold' }}>PDF thumbnail</Text>
        <Text style={{ fontSize: '0.8125rem', color: '#979cb0' }}>This will be shown as the PDF thumbnail if no thumbnail is uploaded.</Text>

        {firstImage && (
          <div className=" rounded-md border border-[#555c75] ">
            <img src={firstImage} alt="First page of PDF" width={300} height={450} className="mx-auto my-4 block rounded-md" />
          </div>
        )}
      </div>

      {/* 
      // show the pdf inside a reader
      {pdfUrl && (
        <div>
          <h3>Uploaded PDF</h3>
          <iframe src={pdfUrl} width="600" height="400" title="Uploaded PDF"></iframe>
        </div>
      )} */}
    </div>
  );
};

export default PdfUpload;
