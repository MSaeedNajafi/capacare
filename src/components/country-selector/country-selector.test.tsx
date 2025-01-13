import { render, screen, fireEvent, act } from '@testing-library/react';
import { CountrySelector } from './index';
import userEvent from '@testing-library/user-event';

jest.mock('@/lib/utils/iso-3166-countries/country-codes', () => ({
  isoCountries: [
    { Code: 'NO', Name: 'Norway' },
    { Code: 'SE', Name: 'Sweden' },
    { Code: 'DK', Name: 'Denmark' },
    { Code: 'FI', Name: 'Finland' },
  ],
}));

const mockOnCountryChange = jest.fn();

describe('CountrySelector', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with default country (NO) when no initial country provided', () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);
    expect(screen.getByText(/Norway/)).toBeInTheDocument();
    expect(mockOnCountryChange).toHaveBeenCalledWith('NO');
  });

  it('renders with provided initial country', () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} initialCountry="SE" />);
    expect(screen.getByText(/Sweden/)).toBeInTheDocument();
    expect(mockOnCountryChange).toHaveBeenCalledWith('SE');
  });

  it('opens dropdown and shows all countries on input click', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      fireEvent.click(screen.getByRole('textbox'));
      fireEvent.change(screen.getByRole('textbox'), { target: { value: '' } });
    });

    expect(screen.getByText(/Sweden/)).toBeInTheDocument();
    expect(screen.getByText(/Denmark/)).toBeInTheDocument();
    expect(screen.getByText(/Finland/)).toBeInTheDocument();
  });

  it('filters countries based on search input', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      const input = screen.getByRole('textbox');
      await userEvent.clear(input);
      await userEvent.type(input, 'den');
    });

    await screen.findByText(/Denmark/);
    expect(screen.getByText(/Sweden/)).toBeInTheDocument();
  });

  it('selects country when clicked from dropdown', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      const input = screen.getByRole('textbox');
      fireEvent.click(input);
      fireEvent.change(input, { target: { value: '' } });
    });

    await act(async () => {
      fireEvent.click(screen.getByText('Sweden'));
    });

    expect(screen.getByText(/Sweden/)).toBeInTheDocument();
    expect(mockOnCountryChange).toHaveBeenCalledWith('SE');
  });

  it('shows "No countries found" for invalid search', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      const input = screen.getByRole('textbox');
      await userEvent.clear(input);
      await userEvent.type(input, 'xyzabc');
    });

    expect(screen.getByText('No countries found')).toBeInTheDocument();
  });

  it('closes dropdown when clicking outside', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      fireEvent.click(screen.getByRole('textbox'));
      fireEvent.mouseDown(document.body);
    });

    expect(screen.queryByText('Sweden')).not.toBeInTheDocument();
  });

  it('resets to selected country on blur with invalid input', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      const input = screen.getByRole('textbox');
      await userEvent.clear(input);
      await userEvent.type(input, 'Invalid Country');
      fireEvent.mouseDown(document.body);
    });

    expect(screen.getByRole('textbox')).toHaveValue('Norway');
  });

  it('searches by country code', async () => {
    render(<CountrySelector onCountryChange={mockOnCountryChange} />);

    await act(async () => {
      const input = screen.getByRole('textbox');
      await userEvent.clear(input);
      await userEvent.type(input, 'SE');
    });

    expect(screen.getByText(/Sweden/)).toBeInTheDocument();
  });
});
