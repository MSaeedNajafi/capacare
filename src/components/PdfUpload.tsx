import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { Text } from '@sanity/ui';
import { FiUpload } from 'react-icons/fi';

const PdfUpload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [firstImage, setFirstImage] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files ? event.target.files[0] : null;

    if (selectedFile) {
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        setFile(null);
      }
    }
  };

  useEffect(() => {
    const loadImages = async () => {
      if (!file) return;

      try {
        const response = await fetch(URL.createObjectURL(file));
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);

        if (pdfImages.length > 0) {
          setFirstImage(pdfImages[0]);
        }
      } catch (error) {
        setFile(null);
      }
    };

    loadImages();
  }, [file]);

  return (
    <div>
      <div className="mb-2 flex items-center rounded-md border border-[#555c75]">
        <label htmlFor="pdf-upload-input" className="flex cursor-pointer items-center border-r border-[#555c75] px-4 py-2 text-white">
          <FiUpload className="mr-2" />
          <span>{file ? 'Change PDF' : 'Upload PDF'}</span>
        </label>

        <div className="flex-1 px-4 py-2 text-sm text-gray-600">{file ? <Text>{file.name}</Text> : <Text>No file selected</Text>}</div>
      </div>

      <input type="file" id="pdf-upload-input" accept=".pdf" onChange={handleFileChange} className="hidden" />

      {firstImage && (
        <div className="mt-4 border-2 border-white bg-slate-900">
          <img src={firstImage} alt="First page of PDF" width={300} height={450} className="mx-auto my-4 block rounded-md" />
        </div>
      )}
    </div>
  );
};

export default PdfUpload;
