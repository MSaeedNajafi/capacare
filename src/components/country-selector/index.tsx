'use client';

import { Select, SelectItem } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import { BankLocation } from '@/lib/common-types/bank-location';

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
    return <div className="h-10 w-full animate-pulse rounded-lg bg-gray-200" />;
  }

  return (
    <Select
      label="Select Capacare branch to donate to:"
      selectedKeys={userCountry ? [userCountry] : []}
      onChange={(e) => {
        setUserCountry(e.target.value);
        onCountryChange(e.target.value);
      }}
      className="rounded-lg shadow-sm"
    >
      {locations.map((location) => (
        <SelectItem key={location.code} value={location.code}>
          {location.name}
        </SelectItem>
      ))}
    </Select>
  );
};
