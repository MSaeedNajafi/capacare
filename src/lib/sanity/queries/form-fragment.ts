import { groq } from 'next-sanity';

export const formFragment = groq`
  "formData": @->{
    title,
    subtitle,
    "contactForm": contactForm-> {
      _id,
      _type,
      title,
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
  }
`;
