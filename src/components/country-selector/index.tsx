'use client';

import { Select, SelectItem } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import { BankLocation } from '@/lib/common-types/bank-location-details';

interface CountrySelectorProps {
  locations: BankLocation[];
  onCountryChange: (country: string) => void;
  initialCountry?: string;
}

/**
 * Vercel geoLocation only works in production environments.
 * This means that in development environments the correct country code won't be returned by the API.
 */
export const CountrySelector = ({ locations, onCountryChange, initialCountry }: CountrySelectorProps) => {
  const [userCountry, setUserCountry] = useState<string>(initialCountry || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const detectUserCountry = async () => {
      try {
        const response = await fetch('/api/geo');
        const data = await response.json();

        const countryCode = data.country;
        const isValidCountry = locations.some((loc) => loc.code === countryCode);
        const detectedCountry = isValidCountry ? countryCode : locations[0]?.code;
        setUserCountry(detectedCountry);
        onCountryChange(detectedCountry);
      } catch (error) {
        console.error('Failed to detect country:', error);
        const fallbackCountry = locations[0]?.code;
        setUserCountry(fallbackCountry);
        onCountryChange(fallbackCountry);
      } finally {
        setLoading(false);
      }
    };

    detectUserCountry();
  }, [locations, onCountryChange]);

  if (loading) {
    return <div className="h-14 w-full animate-pulse rounded-lg bg-gray-100" />;
  }

  const handleSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    if (newValue) {
      setUserCountry(newValue);
      onCountryChange(newValue);
    }
  };

  return (
    <Select
      labelPlacement="outside"
      selectedKeys={userCountry ? [userCountry] : []}
      onChange={handleSelectionChange}
      classNames={{
        base: 'w-full',
        label: 'text-gray-500 text-sm font-normal',
        trigger: 'bg-white border-gray-200 data-[hover=true]:border-gray-300 rounded-lg h-14 px-4',
        value: 'text-base font-normal',
        innerWrapper: 'h-full',
        selectorIcon: 'text-gray-400',
        listbox: 'bg-white border border-gray-200 rounded-lg shadow-lg',
        listboxWrapper: 'max-h-[400px]',
      }}
      aria-label="Select donation country"
      variant="bordered"
      disallowEmptySelection
    >
      {locations.map((location) => (
        <SelectItem key={location.code} value={location.code} className="px-4 py-3">
          {location.name}
        </SelectItem>
      ))}
    </Select>
  );
};
