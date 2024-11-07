'use client';

import { useState, ChangeEvent, FormEvent } from 'react';

type FormType = 'general' | 'trainer' | 'student';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  profession: string;
  message: string;
  motivation: string;
  experience: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  motivation?: string;
  experience?: string;
}

interface ContactFormProps {
  formType?: FormType;
  onSubmit: (data: FormData) => void;
}

export const ContactForm = ({ formType = 'general', onSubmit }: ContactFormProps) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    profession: '',
    message: '',
    motivation: '',
    experience: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is requiprimary';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is requiprimary';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is requiprimary';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (formType !== 'general' && !formData.motivation.trim()) {
      newErrors.motivation = 'Motivation is requiprimary';
    }
    if (formType === 'trainer' && !formData.experience.trim()) {
      newErrors.experience = 'Experience is requiprimary';
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);

    // const newErrors = validateForm();
    // if (Object.keys(newErrors).length === 0) {
    //   onSubmit(formData);
    // } else {
    //   setErrors(newErrors);
    // }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-gray-700" htmlFor="firstName">
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full rounded-md border p-2 ${errors.firstName ? 'border-primary-500' : 'border-gray-300'}`}
          />
          {errors.firstName && <p className="mt-1 text-sm text-primary-500">{errors.firstName}</p>}
        </div>

        <div>
          <label className="mb-2 block text-gray-700" htmlFor="lastName">
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full rounded-md border p-2 ${errors.lastName ? 'border-primary-500' : 'border-gray-300'}`}
          />
          {errors.lastName && <p className="mt-1 text-sm text-primary-500">{errors.lastName}</p>}
        </div>

        <div>
          <label className="mb-2 block text-gray-700" htmlFor="email">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full rounded-md border p-2 ${errors.email ? 'border-primary-500' : 'border-gray-300'}`}
          />
          {errors.email && <p className="mt-1 text-sm text-primary-500">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-2 block text-gray-700" htmlFor="phone">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2"
          />
        </div>

        <div>
          <label className="mb-2 block text-gray-700" htmlFor="country">
            Country
          </label>
          <input
            type="text"
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 p-2"
          />
        </div>

        {formType !== 'general' && (
          <div>
            <label className="mb-2 block text-gray-700" htmlFor="profession">
              Current Profession
            </label>
            <input
              type="text"
              id="profession"
              name="profession"
              value={formData.profession}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 p-2"
            />
          </div>
        )}
      </div>

      {formType !== 'general' && (
        <div className="mb-6">
          <label className="mb-2 block text-gray-700" htmlFor="motivation">
            Motivation for Applying *
          </label>
          <textarea
            id="motivation"
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            rows={4}
            className={`w-full rounded-md border p-2 ${errors.motivation ? 'border-primary-500' : 'border-gray-300'}`}
          />
          {errors.motivation && <p className="mt-1 text-sm text-primary-500">{errors.motivation}</p>}
        </div>
      )}

      {formType === 'trainer' && (
        <div className="mb-6">
          <label className="mb-2 block text-gray-700" htmlFor="experience">
            Relevant Experience *
          </label>
          <textarea
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            rows={4}
            className={`w-full rounded-md border p-2 ${errors.experience ? 'border-primary-500' : 'border-gray-300'}`}
          />
          {errors.experience && <p className="mt-1 text-sm text-primary-500">{errors.experience}</p>}
        </div>
      )}

      {formType === 'general' && (
        <div className="mb-6">
          <label className="mb-2 block text-gray-700" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-md border border-gray-300 p-2"
          />
        </div>
      )}

      <button type="submit" className="rounded-md bg-primary-600 px-6 py-2 text-white transition-colors duration-200 hover:bg-primary-700">
        Submit
      </button>
    </form>
  );
};
