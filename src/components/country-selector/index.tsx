'use client';

import { Select, SelectItem } from '@nextui-org/react';
import { useEffect, useState } from 'react';
import { BankLocation } from '@/lib/common-types/bank-location';

interface CountrySelectorProps {
  locations: BankLocation[];
}

/**
 * Vercel geoLocation only works in production environments.
 * This means that in development environments the correct country code won't be returned by the API.
 */
export const CountrySelector = ({ locations }: CountrySelectorProps) => {
  const [userCountry, setUserCountry] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const detectUserCountry = async () => {
      try {
        const response = await fetch('/api/geo');
        const data = await response.json();

        const countryCode = data.country;

        const isValidCountry = locations.some((loc) => loc.code === countryCode);
        setUserCountry(isValidCountry ? countryCode : locations[0]?.code);
      } catch (error) {
        console.error('Failed to detect country:', error);
        setUserCountry(locations[0]?.code);
      } finally {
        setLoading(false);
      }
    };

    detectUserCountry();
  }, [locations]);

  if (loading) {
    return <div className="h-10 w-full animate-pulse rounded-lg bg-gray-200" />;
  }

  return (
    <Select
      label="Select Capacare branch to donate to:"
      selectedKeys={userCountry ? [userCountry] : []}
      onChange={(e) => setUserCountry(e.target.value)}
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
