'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { FormField, ContactForm as ContactFormType } from '../query-types';

interface FormData {
  [key: string]: string;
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/send-form-as-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formData,
          formConfig: form,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({});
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
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Helper to determine if a field should be full width
  const isFullWidth = (type: string) => ['textarea', 'message'].includes(type);

  // Group fields into rows (2 columns for regular fields, 1 column for full-width fields)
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
      value: formData[field.identifier] || '',
      onChange: handleChange,
      placeholder: field.placeholder,
      className: `w-full rounded-md border p-2 ${errors[field.identifier] ? 'border-primary-500' : 'border-gray-300'}`,
    };

    switch (field.type) {
      case 'textarea':
        return <textarea {...commonProps} rows={4} />;

      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select an option</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'email':
        return <input {...commonProps} type="email" />;

      case 'tel':
        return <input {...commonProps} type="tel" />;

      default:
        return <input {...commonProps} type="text" />;
    }
  };

  return (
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

      {submitStatus === 'success' && <p className="mb-4 text-green-600">Message sent successfully!</p>}

      {submitStatus === 'error' && <p className="mb-4 text-red-600">Failed to send message. Please try again.</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className={`rounded-md bg-primary-600 px-6 py-2 text-white transition-colors duration-200 
          ${isSubmitting ? 'cursor-not-allowed opacity-50' : 'hover:bg-primary-700'}`}
      >
        {isSubmitting ? 'Sending...' : form.submitButtonText}
      </button>
    </form>
  );
}
