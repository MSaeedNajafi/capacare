/**
 * FormRenderer Component - A comprehensive form handling component with file upload and reCAPTCHA integration
 *
 * Features:
 * - Dynamic form field rendering based on configuration
 * - File upload support with type and size validation
 * - reCAPTCHA v3 integration
 * - Responsive grid layout
 * - Real-time form validation
 * - Comprehensive error handling
 * - Customizable submit button
 *
 * @prop form - Configuration object for form structure and behavior
 *   - fields: Array of form field configurations
 *     - identifier: Unique field identifier
 *     - type: Field type (text, email, file, textarea, select)
 *     - label: Field display label
 *     - required: Whether field is mandatory
 *     - maxFileSize: Maximum file size in MB (for file fields)
 *     - acceptedFileTypes: Array of accepted MIME types (for file fields)
 *     - options: Array of options (for select fields)
 *   - submitButtonText: Custom text for submit button
 */

import { useReCaptcha } from 'next-recaptcha-v3';
import { ChangeEvent, FormEvent, useState } from 'react';
import { FormErrors, FormField } from '@/lib/common-types/custom-form';
import { Button } from '@/components/common/button';
import { CustomButtonColor } from '@/components/common/button/enums';
import { ContactFormProps, FormData as FormDataType } from '@/lib/common-types/custom-form';

export function FormRenderer({ form }: ContactFormProps) {
  const { executeRecaptcha } = useReCaptcha();
  const [formData, setFormData] = useState<FormDataType>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Helper function to validate file types
  const isValidFileType = (file: File, acceptedTypes: string[]): boolean => {
    return acceptedTypes.some((type) => {
      // Handle wildcard file types (e.g., 'image/*')
      if (type.endsWith('/*')) {
        const generalType = type.split('/')[0];
        return file.type.startsWith(`${generalType}/`);
      }
      // Special handling for PDFs
      if (type === 'application/pdf') {
        return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      }
      // Direct type comparison
      return file.type === type;
    });
  };

  // Comprehensive form validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    form.fields.forEach((field) => {
      // Skip validation for optional empty fields
      if (!field.required && (!formData[field.identifier] || formData[field.identifier] === '')) {
        return;
      }

      // Required field validation
      if (field.required && (!formData[field.identifier] || formData[field.identifier] === '')) {
        newErrors[field.identifier] = 'This field is required';
        isValid = false;
        return;
      }

      // Email format validation
      if (field.type === 'email' && formData[field.identifier]) {
        const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
        if (!emailRegex.test(formData[field.identifier] as string)) {
          newErrors[field.identifier] = 'Please enter a valid email address';
          isValid = false;
        }
      }

      // File upload validation
      if (field.type === 'file' && formData[field.identifier]) {
        const file = formData[field.identifier] as File;

        // Check file size
        if (field.maxFileSize && file.size > field.maxFileSize * 1024 * 1024) {
          newErrors[field.identifier] = `File size must be less than ${field.maxFileSize}MB`;
          isValid = false;
        }

        // Check file type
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

  // Form submission handler
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitError(null);

    try {
      // Execute reCAPTCHA verification
      const token = await executeRecaptcha('submit_form');

      // Prepare form data for submission
      const submitFormData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submitFormData.append(key, value);
      });

      // Add form configuration and reCAPTCHA token
      submitFormData.append('formConfig', JSON.stringify(form));
      submitFormData.append('captchaToken', token);

      // Send form data to server
      const response = await fetch('/api/send-form-as-email', {
        method: 'POST',
        body: submitFormData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      // Reset form on success
      setSubmitStatus('success');
      setFormData({});
    } catch (error) {
      setSubmitStatus('error');
      setSubmitError(error instanceof Error ? error.message : 'Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Input change handler for text inputs
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear any existing errors for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // File input change handler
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

    // Update form data with valid file
    setFormData((prev) => ({
      ...prev,
      [field.identifier]: file,
    }));

    // Clear any existing errors
    if (errors[field.identifier]) {
      setErrors((prev) => ({
        ...prev,
        [field.identifier]: '',
      }));
    }
  };

  // Helper for determining full-width fields
  const isFullWidth = (type: string) => ['textarea', 'message'].includes(type);

  // Field layout manager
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
    <form onSubmit={handleSubmit}>
      {submitStatus === 'success' && <div className="mb-6 rounded-md bg-green-50 p-4 text-green-800">Message sent successfully!</div>}

      {submitStatus === 'error' && (
        <div className="mb-6 rounded-md bg-red-50 p-4 text-red-800">{submitError || 'Failed to send message. Please try again.'}</div>
      )}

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

      <Button color={CustomButtonColor.Primary} size="md" className="w-36" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : form.submitButtonText}
      </Button>
    </form>
  );
}
