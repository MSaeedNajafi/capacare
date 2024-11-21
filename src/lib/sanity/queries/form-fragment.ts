import { groq } from 'next-sanity';

export const formFragment = groq`
  "formData": @->{
    title,
    subtitle,
    _id,
    _type,
    "fields": fields[] {
      _key,
      label,
      "identifier": identifier.current,
      type,
      required,
      placeholder,
      options,
      acceptedFileTypes,
      maxFileSize
    },
    submitButtonText
  }
`;
