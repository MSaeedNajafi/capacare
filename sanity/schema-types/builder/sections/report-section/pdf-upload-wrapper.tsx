import React from 'react';
import PdfUpload from 'src/components/pdf-uploads';
import { ObjectInputProps, FileValue, useFormValue, useClient } from 'sanity';

const PdfUploadWrapper: React.FC<ObjectInputProps<FileValue>> = (props) => {
  const document = useFormValue([]) as any;
  const client = useClient();

  return (
    <PdfUpload
      {...props}
      value={props.value}
      onChange={props.onChange}
      onSetFieldValue={async (fieldName: string, value: any) => {
        const documentId = document._id;

        // Create a patch to update the thumbnail field
        try {
          await client
            .patch(documentId)
            .set({
              thumbnail: {
                _type: 'image',
                asset: value.asset,
              },
            })
            .commit();
        } catch (error) {
          console.error('Failed to update thumbnail:', error);
        }
      }}
    />
  );
};

export default PdfUploadWrapper;
