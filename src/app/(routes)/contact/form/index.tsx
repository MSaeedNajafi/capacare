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
  onSubmit: (data: FormData) => void;
}

export function ContactForm({ form, onSubmit }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Use identifier
    //instead of identifier
    const newErrors: FormErrors = {};
    form.fields.forEach((field) => {
      if (field.required && !formData[field.identifier]) {
        newErrors[field.identifier] = `${field.label} is required`;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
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
    // Create commonProps with the current string value of the identifier
    const commonProps = {
      id: field.identifier, // Use the string value
      name: field.identifier, // Use the string value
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

      <button type="submit" className="rounded-md bg-primary-600 px-6 py-2 text-white transition-colors duration-200 hover:bg-primary-700">
        {form.submitButtonText}
      </button>
    </form>
  );
}
