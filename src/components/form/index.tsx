'use client';

import { useState, FormEvent, ChangeEvent, useEffect } from 'react';
import { FormField, CustomForm as ContactFormType } from '@/lib/common-types/custom-form';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import Script from 'next/script';

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

interface FormData {
  [key: string]: string | File;
}

interface FormErrors {
  [key: string]: string;
}

interface ContactFormProps {
  form: ContactFormType;
}

export function ContactForm({ form }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string>('');

  useEffect(() => {
    window.grecaptcha?.ready(() => {
      executeCaptcha();
    });
  });

  const executeCaptcha = async () => {
    try {
      const token = await window.grecaptcha.execute(process.env.NEXT_PUBLIC_CAPTCHA_KEY!, {
        action: 'submit_form',
      });
      setCaptchaToken(token);
    } catch (error) {
      console.error('reCAPTCHA execution failed:', error);
      setErrors((prev) => ({
        ...prev,
        captcha: 'Failed to verify reCAPTCHA. Please try again.',
      }));
    }
  };

  const isValidFileType = (file: File, acceptedTypes: string[]): boolean => {
    return acceptedTypes.some((type) => {
      if (type.endsWith('/*')) {
        const generalType = type.split('/')[0];
        return file.type.startsWith(`${generalType}/`);
      }
      // For specific file types, check both MIME type and file extension
      if (type === 'application/pdf') {
        return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      }
      return file.type === type;
    });
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    form.fields.forEach((field) => {
      // Skip validation if field is not required and empty
      if (!field.required && (!formData[field.identifier] || formData[field.identifier] === '')) {
        return;
      }

      // Required field validation
      if (field.required && (!formData[field.identifier] || formData[field.identifier] === '')) {
        newErrors[field.identifier] = 'This field is required';
        isValid = false;
        return;
      }

      // Email validation
      if (field.type === 'email' && formData[field.identifier]) {
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        if (!emailRegex.test(formData[field.identifier] as string)) {
          newErrors[field.identifier] = 'Please enter a valid email address';
          isValid = false;
        }
      }

      // File validation
      if (field.type === 'file' && formData[field.identifier]) {
        const file = formData[field.identifier] as File;

        if (field.maxFileSize && file.size > field.maxFileSize * 1024 * 1024) {
          newErrors[field.identifier] = `File size must be less than ${field.maxFileSize}MB`;
          isValid = false;
        }

        if (field.acceptedFileTypes?.length) {
          if (!isValidFileType(file, field.acceptedFileTypes)) {
            newErrors[field.identifier] = `Invalid file type. Accepted types: ${field.acceptedFileTypes.join(', ')}`;
            isValid = false;
          }
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (!captchaToken) {
      setErrors((prev) => ({
        ...prev,
        captcha: 'Please wait for CAPTCHA verification',
      }));
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const submitFormData = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        submitFormData.append(key, value);
      });

      submitFormData.append('formConfig', JSON.stringify(form));
      submitFormData.append('captchaToken', captchaToken);

      const response = await fetch('/api/send-form-as-email', {
        method: 'POST',
        body: submitFormData,
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({});
      // Refresh captcha after successful submission
      executeCaptcha();
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, field: FormField) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size
    if (field.maxFileSize && file.size > field.maxFileSize * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        [field.identifier]: `File size must be less than ${field.maxFileSize}MB`,
      }));
      return;
    }

    // Validate file type
    if (field.acceptedFileTypes?.length) {
      if (!isValidFileType(file, field.acceptedFileTypes)) {
        setErrors((prev) => ({
          ...prev,
          [field.identifier]: `Invalid file type. Accepted types: ${field.acceptedFileTypes!.join(', ')}`,
        }));
        return;
      }
    }

    setFormData((prev) => ({
      ...prev,
      [field.identifier]: file,
    }));

    if (errors[field.identifier]) {
      setErrors((prev) => ({
        ...prev,
        [field.identifier]: '',
      }));
    }
  };

  const isFullWidth = (type: string) => ['textarea', 'message'].includes(type);

  const renderFields = () => {
    const fields = form.fields;
    let currentRow: FormField[] = [];
    const rows: FormField[][] = [];

    fields.forEach((field) => {
      if (isFullWidth(field.type)) {
        if (currentRow.length > 0) {
          rows.push([...currentRow]);
          currentRow = [];
        }
        rows.push([field]);
      } else {
        currentRow.push(field);
        if (currentRow.length === 2) {
          rows.push([...currentRow]);
          currentRow = [];
        }
      }
    });

    if (currentRow.length > 0) {
      rows.push([...currentRow]);
    }

    return rows;
  };

  const renderField = (field: FormField) => {
    const commonProps = {
      id: field.identifier,
      name: field.identifier,
      className: `w-full rounded-md border p-2 min-h-[42px] ${errors[field.identifier] ? 'border-primary-500' : 'border-gray-300'}`,
    };

    switch (field.type) {
      case 'file':
        return (
          <div className="relative">
            <input
              type="file"
              {...commonProps}
              className="hidden"
              onChange={(e) => handleFileChange(e, field)}
              accept={field.acceptedFileTypes?.join(',')}
            />
            <div
              className="flex min-h-[42px] w-full cursor-pointer items-center gap-2 rounded-md border
                        border-gray-300 bg-white px-3 py-2 hover:bg-gray-50"
              onClick={() => document.getElementById(field.identifier)?.click()}
            >
              <span className="text-gray-500">{formData[field.identifier] ? (formData[field.identifier] as File).name : 'Choose file...'}</span>
            </div>
            {field.acceptedFileTypes && <p className="mt-1 text-sm text-gray-500">Accepted files: {field.acceptedFileTypes.join(', ')}</p>}
            {field.maxFileSize && <p className="mt-1 text-sm text-gray-500">Maximum size: {field.maxFileSize}MB</p>}
          </div>
        );

      case 'textarea':
        return <textarea {...commonProps} rows={4} value={(formData[field.identifier] as string) || ''} onChange={handleChange} />;

      case 'select':
        return (
          <select
            {...commonProps}
            className={`${commonProps.className} appearance-none bg-white`}
            value={(formData[field.identifier] as string) || ''}
            onChange={handleChange}
          >
            <option value="">Select an option</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'email':
        return <input {...commonProps} type="email" value={(formData[field.identifier] as string) || ''} onChange={handleChange} />;

      default:
        return <input {...commonProps} type="text" value={(formData[field.identifier] as string) || ''} onChange={handleChange} />;
    }
  };

  return (
    <>
      <Script src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_CAPTCHA_KEY}`} async defer />
      <form onSubmit={handleSubmit}>
        {renderFields().map((row, rowIndex) => (
          <div key={rowIndex} className={`mb-6 grid grid-cols-1 gap-4 ${row.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-1'}`}>
            {row.map((field) => (
              <div key={field._key}>
                <label className="mb-2 block text-gray-700" htmlFor={field.identifier}>
                  {field.label}
                  {field.required && <span className="ml-1 text-primary-500">*</span>}
                </label>

                {renderField(field)}

                {errors[field.identifier] && <p className="mt-1 text-sm text-primary-500">{errors[field.identifier]}</p>}
              </div>
            ))}
          </div>
        ))}

        {submitStatus === 'success' && <p className="mb-4 text-success-500">Message sent successfully!</p>}

        {submitStatus === 'error' && <p className="mb-4 text-primary-500">Failed to send message. Please try again.</p>}

        {/*<Button color={CustomButtonColor.Primary} size="md" className="w-36" disabled={isSubmitting}>*/}
        {/*  {isSubmitting ? 'Sending...' : form.submitButtonText}*/}
        {/*</Button>*/}

        <Button color={CustomButtonColor.Primary} size="md" className="w-36" disabled={isSubmitting || !captchaToken}>
          {isSubmitting ? 'Sending...' : form.submitButtonText}
        </Button>
        {errors.captcha && <p className="mb-4 text-primary-500">{errors.captcha}</p>}
      </form>
    </>
  );
}
