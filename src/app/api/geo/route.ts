import { geolocation } from '@vercel/functions';
import { NextResponse } from 'next/server';

export interface GeoResponse {
  city: string;
  country: string;
  region: string;
}

/**
 * Vercel geoLocation only works in production environments.
 * This means that in development environments the correct country code won't be returned by the API.
 */
export async function GET(request: Request) {
  const { city, country, region } = geolocation(request);

  return NextResponse.json({
    city,
    country,
    region,
  });
}
