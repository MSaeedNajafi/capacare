/**
 * A searchable country selector component that displays a dropdown of ISO countries.
 * Supports search by country name or ISO code, keyboard navigation, and click-outside handling.
 * Displays selected country with ISO code and provides search functionality for finding countries.
 *
 * @component
 * @param {Object} props
 * @param {function} props.onCountryChange - Callback function that receives the selected country code
 * @param {string} [props.initialCountry] - Optional initial country code (defaults to 'NO' for Norway)
 */

import { ISOCountry } from '@/lib/common-types/iso-country';
import React, { useState, useEffect, useRef } from 'react';
import { FiCheck } from 'react-icons/fi';
import { isoCountries } from '@/lib/utils/iso-3166-countries/country-codes';

const FALLBACK_COUNTRY = 'NO';

interface CountrySelectorProps {
  onCountryChange: (code: string) => void;
  initialCountry?: string;
}

/**
 * Vercel geoLocation only works in production environments.
 * This means that in development environments the correct country code won't be returned by the API.
 */
export const CountrySelector = ({ onCountryChange, initialCountry }: CountrySelectorProps) => {
  const getInitialCountry = () => {
    if (initialCountry) {
      return isoCountries.find((country) => country.Code === initialCountry) || isoCountries.find((country) => country.Code === FALLBACK_COUNTRY)!;
    }
    return isoCountries.find((country) => country.Code === FALLBACK_COUNTRY)!;
  };

  const [selectedCountry, setSelectedCountry] = useState<ISOCountry>(getInitialCountry());
  const [inputValue, setInputValue] = useState(getInitialCountry().Name);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialCountry) {
      const countryData = isoCountries.find((country) => country.Code === initialCountry);
      if (countryData) {
        setSelectedCountry(countryData);
        setInputValue(countryData.Name);
      }
    } else {
      const defaultCountry = isoCountries.find((country) => country.Code === FALLBACK_COUNTRY)!;
      setSelectedCountry(defaultCountry);
      setInputValue(defaultCountry.Name);
    }
    onCountryChange(initialCountry || FALLBACK_COUNTRY);
  }, [initialCountry, onCountryChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsSearching(false);
        if (selectedCountry) {
          setInputValue(selectedCountry.Name);
        } else {
          const defaultCountry = isoCountries.find((country) => country.Code === FALLBACK_COUNTRY)!;
          setSelectedCountry(defaultCountry);
          setInputValue(defaultCountry.Name);
          onCountryChange(defaultCountry.Code);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedCountry, onCountryChange]);

  const filteredCountries = isSearching
    ? isoCountries.filter(
        (country) => country.Name.toLowerCase().includes(inputValue.toLowerCase()) || country.Code.toLowerCase().includes(inputValue.toLowerCase()),
      )
    : isoCountries;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsSearching(false);
        if (selectedCountry) {
          setInputValue(selectedCountry.Name);
        } else {
          const defaultCountry = isoCountries[0];
          setSelectedCountry(defaultCountry);
          setInputValue(defaultCountry.Name);
          onCountryChange(defaultCountry.Code);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedCountry, onCountryChange]);

  const handleCountrySelect = (country: ISOCountry) => {
    setSelectedCountry(country);
    setInputValue(country.Name);
    setIsSearching(false);
    setIsOpen(false);
    onCountryChange(country.Code);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setIsSearching(true);
    if (!isOpen) setIsOpen(true);
  };

  const handleInputClick = () => {
    setIsOpen(true);
    setIsSearching(true);
  };

  return (
    <div className="space-y-4">
      {/* Selected country indicator */}
      {selectedCountry && (
        <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 text-gray-800">
          <div className="flex items-center space-x-3">
            <FiCheck className="text-primary" size={18} />
            <span className="text-base">
              {selectedCountry.Name} ({selectedCountry.Code})
            </span>
          </div>
        </div>
      )}

      {/* Search input container */}
      <div className="relative" ref={dropdownRef}>
        <input
          ref={inputRef}
          type="text"
          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-base 
                   transition-colors placeholder:text-gray-400 focus:border-primary 
                   focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder={selectedCountry ? 'Search for a different country...' : 'Search countries...'}
          value={inputValue}
          onChange={handleInputChange}
          onClick={handleInputClick}
        />

        {/* Dropdown menu */}
        {isOpen && (
          <div
            className="absolute z-10 mt-2 max-h-64 w-full overflow-auto rounded-xl 
                        border border-gray-100 bg-white shadow-lg"
          >
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.Code}
                  className={`w-full px-4 py-3 text-left transition-colors
                    ${selectedCountry?.Code === country.Code ? 'bg-primary/5 text-primary' : 'text-gray-800 hover:bg-gray-50'}`}
                  onClick={() => handleCountrySelect(country)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base">{country.Name}</span>
                    <span className="text-sm text-gray-500">({country.Code})</span>
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-base text-gray-500">No countries found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CountrySelector;
