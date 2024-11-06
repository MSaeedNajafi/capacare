'use client';

import { ContactForm } from '@/components/contact-form';

export const Application = () => {
  const handleApplication = (data: any) => {
    console.log(data);
  };

  return <ContactForm formType="student" onSubmit={handleApplication} />;
};
