import { render, screen, fireEvent } from '@testing-library/react';
import { FormRenderer } from './form-renderer';
import { useReCaptcha } from 'next-recaptcha-v3';
import '@testing-library/jest-dom';
import { CustomForm } from '@/lib/common-types/custom-form';

jest.mock('next-recaptcha-v3', () => ({
  useReCaptcha: jest.fn(),
}));

describe('FormRenderer', () => {
  const mockExecuteRecaptcha = jest.fn(() => Promise.resolve('mock-token'));
  const mockFetch = jest.fn();

  beforeEach(() => {
    (useReCaptcha as jest.Mock).mockReturnValue({
      executeRecaptcha: mockExecuteRecaptcha,
    });
    global.fetch = mockFetch;
    mockFetch.mockClear();
    mockExecuteRecaptcha.mockClear();
  });

  const mockForm: CustomForm = {
    _id: 'contact-form-1',
    _type: 'form',
    title: 'Contact Us',
    subtitle: 'Send us a message',
    background: 'background',
    fields: [
      {
        _key: '1',
        identifier: 'name',
        type: 'text',
        label: 'Name',
        required: true,
        placeholder: 'Enter your name',
      },
      {
        _key: '2',
        identifier: 'email',
        type: 'email',
        label: 'Email',
        required: true,
        placeholder: 'your@email.com',
      },
      {
        _key: '3',
        identifier: 'subject',
        type: 'select',
        label: 'Subject',
        required: true,
        options: ['General Inquiry', 'Support', 'Partnership'],
      },
      {
        _key: '4',
        identifier: 'message',
        type: 'textarea',
        label: 'Message',
        required: true,
        placeholder: 'Your message here',
      },
    ],
    submitButtonText: 'Send Message',
  };

  test('validates required fields', async () => {
    render(<FormRenderer form={mockForm} />);

    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

    const errors = await screen.findAllByText('This field is required');
    expect(errors.length).toBeGreaterThan(0);
  });

  test('submits form successfully', async () => {
    mockFetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ success: true }),
      }),
    );

    render(<FormRenderer form={mockForm} />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'John Doe' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'john@example.com' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /message/i }), {
      target: { value: 'Test message' },
    });
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'General Inquiry' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

    await screen.findByText('Message sent successfully!');
    expect(mockExecuteRecaptcha).toHaveBeenCalledWith('submit_form');
    expect(mockFetch).toHaveBeenCalled();
  });

  test('handles submission error', async () => {
    mockFetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ error: 'Server error' }),
      }),
    );

    render(<FormRenderer form={mockForm} />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'John Doe' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'john@example.com' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /message/i }), {
      target: { value: 'Test message' },
    });
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'General Inquiry' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));

    await screen.findByText('Server error');
  });
});
