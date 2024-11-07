'use client';

import { ContactForm } from '@/components/contact-form';

export const Application = () => {
  const handleApplication = async () => {
    try {
      // Send test email
      const response = await fetch('/api/send-form-as-email');
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  return <ContactForm formType="student" onSubmit={handleApplication} />;
};
