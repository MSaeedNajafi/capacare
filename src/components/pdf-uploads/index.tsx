import React, { useState, useEffect } from 'react';
import PdfToImg from 'pdftoimg-js/browser';
import { FiUpload } from 'react-icons/fi';
import { client } from '@/lib/sanity/client';
import { set, unset } from 'sanity';
import { Text } from '@sanity/ui';

const uploadAssetToSanity = async (type: 'file' | 'image', data: File | Buffer, options: any) => {
  try {
    const uploadedAsset = await client.assets.upload(type, data, options);
    return uploadedAsset;
  } catch (error) {
    console.error(`Sanity ${type} upload error:`, error);
    throw new Error(`Failed to upload ${type}`);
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

  const loadImages = async (pdfFile: File | string) => {
    try {
      const response = await fetch(typeof pdfFile === 'string' ? pdfFile : URL.createObjectURL(pdfFile));
      const pdfBuffer = await response.arrayBuffer();
      const pdfImages = await PdfToImg(pdfBuffer);

      if (pdfImages.length > 0) {
        setFirstImage(pdfImages[0]); // Base64 image of the first page
      }
    } catch (error) {
      console.error('Failed to generate PDF thumbnail:', error);
    }
  };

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

  // const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const selectedFile = event.target.files?.[0];

  //   if (!selectedFile) {
  //     setUploadError('No file selected.');
  //     return;
  //   }

  //   if (selectedFile.type !== 'application/pdf') {
  //     setUploadError('Only PDF files are allowed.');
  //     return;
  //   }

  //   setIsUploading(true);
  //   setUploadError(null);

  //   try {
  //     setFile(selectedFile);
  //     await loadImages(selectedFile); // Generate thumbnail from the PDF

  //     // Upload the PDF file
  //     const uploadedPdf = await uploadAssetToSanity('file', selectedFile, {
  //       filename: selectedFile.name,
  //       contentType: 'application/pdf',
  //     });

  //     let res;

  //     console.log('1 ');
  //     // console.log('firstImage inside ', firstImage, '  vs pdfImages[0] ', pdfImages[0]);

  //     // Upload the first page thumbnail as an image (if available)
  //     if (firstImage) {
  //       console.log('2 ');

  //       const base64Data = firstImage.split(',')[1]; // Remove the "data:image/png;base64," prefix
  //       const imageBuffer = Buffer.from(base64Data, 'base64'); // Convert base64 to binary buffer
  //       res = await uploadAssetToSanity('image', imageBuffer, {
  //         filename: `${selectedFile.name}-thumbnail.png`,
  //         contentType: 'image/png',
  //       });
  //       console.log('3 ');
  //     }
  //     console.log('4 ');

  //     console.log('res ', res);
  //     console.log('5 ');

  //     setPdfUrl(uploadedPdf.url);
  //     onChange(uploadedPdf ? set({ _type: 'file', asset: { _ref: uploadedPdf._id } }) : unset());
  //   } catch (error) {
  //     setUploadError('Failed to upload PDF. Please try again.');
  //   } finally {
  //     setIsUploading(false);
  //   }
  // };

  // const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const selectedFile = event.target.files?.[0];

  //   if (!selectedFile) {
  //     setUploadError('No file selected.');
  //     return;
  //   }

  //   if (selectedFile.type !== 'application/pdf') {
  //     setUploadError('Only PDF files are allowed.');
  //     return;
  //   }

  //   setIsUploading(true);
  //   setUploadError(null);

  //   try {
  //     setFile(selectedFile);

  //     // Generate thumbnail from the PDF
  //     const response = await fetch(URL.createObjectURL(selectedFile));
  //     const pdfBuffer = await response.arrayBuffer();
  //     const pdfImages = await PdfToImg(pdfBuffer);

  //     let thumbnailImage = null;

  //     if (pdfImages.length > 0) {
  //       thumbnailImage = pdfImages[0]; // Base64 image of the first page
  //       setFirstImage(thumbnailImage); // Update the state for rendering
  //     }

  //     // Upload the PDF file
  //     const uploadedPdf = await uploadAssetToSanity('file', selectedFile, {
  //       filename: selectedFile.name,
  //       contentType: 'application/pdf',
  //     });

  //     // Upload the first page thumbnail as an image (if available)
  //     let thumbnailAsset = null;
  //     if (thumbnailImage) {
  //       const base64Data = thumbnailImage.split(',')[1]; // Remove the "data:image/png;base64," prefix
  //       const imageBuffer = Buffer.from(base64Data, 'base64'); // Convert base64 to binary buffer
  //       thumbnailAsset = await uploadAssetToSanity('image', imageBuffer, {
  //         filename: `${selectedFile.name}-thumbnail.png`,
  //         contentType: 'image/png',
  //       });
  //     }

  //     // Update the asset reference
  //     // const assetData = {
  //     //   _type: 'file',
  //     //   asset: { _ref: uploadedPdf.asset._id }, // Reference the uploaded PDF asset
  //     //   ...(thumbnailAsset && {
  //     //     thumbnail: {
  //     //       _type: 'image',
  //     //       asset: { _ref: thumbnailAsset.asset._id }, // Reference the uploaded thumbnail asset
  //     //     },
  //     //   }),
  //     // };

  //     // console.log('Asset Data:', assetData);

  //     setPdfUrl(uploadedPdf.asset.url);
  //     // onChange(assetData);
  //     onChange(uploadedPdf ? set({ _type: 'file', asset: { _ref: uploadedPdf._id } }) : unset());
  //   } catch (error) {
  //     setUploadError('Failed to upload PDF. Please try again.');
  //   } finally {
  //     setIsUploading(false);
  //   }
  // };

  // const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const selectedFile = event.target.files?.[0];

  //   if (!selectedFile) {
  //     setUploadError('No file selected.');
  //     return;
  //   }

  //   if (selectedFile.type !== 'application/pdf') {
  //     setUploadError('Only PDF files are allowed.');
  //     return;
  //   }

  //   setIsUploading(true);
  //   setUploadError(null);

  //   try {
  //     setFile(selectedFile);

  //     // Generate thumbnail from the PDF
  //     const response = await fetch(URL.createObjectURL(selectedFile));
  //     const pdfBuffer = await response.arrayBuffer();
  //     const pdfImages = await PdfToImg(pdfBuffer);

  //     let thumbnailAsset = null;
  //     if (pdfImages.length > 0) {
  //       setFirstImage(pdfImages[0]);
  //       const base64Data = pdfImages[0].split(',')[1]; // Remove the "data:image/png;base64," prefix
  //       const imageBuffer = Buffer.from(base64Data, 'base64'); // Convert base64 to binary buffer
  //       thumbnailAsset = await uploadAssetToSanity('image', imageBuffer, {
  //         filename: `${selectedFile.name}-thumbnail.png`,
  //         contentType: 'image/png',
  //       });
  //     }

  //     // Upload the PDF file
  //     const uploadedPdf = await uploadAssetToSanity('file', selectedFile, {
  //       filename: selectedFile.name,
  //       contentType: 'application/pdf',
  //     });

  //     // Update the asset reference
  //     const assetData = {
  //       _type: 'file',
  //       asset: { _ref: uploadedPdf._id }, // Reference the uploaded PDF asset
  //     };

  //     setPdfUrl(uploadedPdf.url);

  //     // Pass assetData and thumbnail as separate fields
  //     onChange(
  //       set({
  //         pdf: assetData, // PDF asset reference
  //         ...(thumbnailAsset && {
  //           thumbnail: {
  //             _type: 'image',
  //             asset: { _ref: thumbnailAsset._id }, // Thumbnail reference
  //           },
  //         }),
  //       }),
  //     );
  //   } catch (error) {
  //     setUploadError('Failed to upload PDF. Please try again.');
  //   } finally {
  //     setIsUploading(false);
  //   }
  // };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      setUploadError('No file selected.');
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      setUploadError('Only PDF files are allowed.');
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      setFile(selectedFile);

      // Upload the PDF file
      const uploadedPdf = await uploadAssetToSanity('file', selectedFile, {
        filename: selectedFile.name,
        contentType: 'application/pdf',
      });

      let thumbnailAsset = null;
      try {
        // Generate thumbnail from the PDF
        const response = await fetch(URL.createObjectURL(selectedFile));
        const pdfBuffer = await response.arrayBuffer();
        const pdfImages = await PdfToImg(pdfBuffer);

        if (pdfImages.length > 0) {
          setFirstImage(pdfImages[0]);
          const base64Data = pdfImages[0].split(',')[1];
          const imageBuffer = Buffer.from(base64Data, 'base64');
          thumbnailAsset = await uploadAssetToSanity('image', imageBuffer, {
            filename: `${selectedFile.name}-thumbnail.png`,
            contentType: 'image/png',
          });
        }
      } catch (thumbnailError) {
        console.error('Failed to upload thumbnail:', thumbnailError);
      }

      console.log('Thumbnail Asset:', thumbnailAsset);

      // Simplified onChange logic
      // onChange(
      //   uploadedPdf
      //     ? set({
      //         _type: 'file',
      //         asset: { _ref: uploadedPdf._id },
      //         ...(thumbnailAsset && {
      //           thumbnail: {
      //             _type: 'image',
      //             asset: { _ref: thumbnailAsset._id },
      //           },
      //         }),
      //       })
      //     : unset(),
      // );

      onChange(
        uploadedPdf
          ? set({
              _type: 'file', // This directly sets the file type
              asset: { _ref: uploadedPdf._id }, // Reference the uploaded PDF
              ...(thumbnailAsset && {
                thumbnail: {
                  _type: 'image',
                  asset: {
                    _type: 'reference',
                    _ref: thumbnailAsset._id,
                  },
                },
              }),
            })
          : unset(),
      );

      console.log('----------------');

      // console.log('uploadedPdf url --> ', uploadedPdf.url);

      // console.log('thumbnailAsset -> ', thumbnailAsset);

      console.log('uploadedPdf -> ', uploadedPdf);
      console.log('-> uploadedPdf thumbnail -> ', uploadedPdf.image);

      console.log('----------------');

      // Update the PDF URL for UI purposes
      setPdfUrl(uploadedPdf.url);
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
          {pdfName ? <Text>{pdfName}</Text> : file && file.name ? <Text>{file.name}</Text> : <Text>No file selected</Text>}
        </div>
      </div>
      <input type="file" id="pdf-upload-input" accept=".pdf" onChange={handleFileChange} className="hidden" />
      <div className="mt-14 flex flex-col gap-3">
        <Text style={{ fontSize: '0.8125rem', fontWeight: 'bold' }}>PDF thumbnail</Text>
        <Text style={{ fontSize: '0.8125rem', color: '#979cb0' }}>This will be shown as the PDF thumbnail if no thumbnail is uploaded.</Text>

        {firstImage && (
          <div className="rounded-md border border-[#555c75]">
            <img src={firstImage} alt="First page of PDF" width={300} height={450} className="mx-auto my-4 block rounded-md" />
          </div>
        )}
      </div>
    </div>
  );
};

export default PdfUpload;
