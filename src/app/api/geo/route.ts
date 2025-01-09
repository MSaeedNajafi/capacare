/**
 * Retrieves geolocation information from the client's request using Vercel's geolocation service
 *
 * This endpoint returns the detected city, country, and region of the requesting client.
 * Note: Vercel's geolocation service only functions in production environments -
 * during local development, location data will not be accurate.
 *
 * @param request - Request object containing client information
 * @returns {GeoResponse} JSON containing:
 *   - city: Client's detected city
 *   - country: Client's detected country code
 *   - region: Client's detected region/state
 *
 * @example
 * GET /api/geolocation
 * Response: {
 *   "city": "Amsterdam",
 *   "country": "NL",
 *   "region": "North Holland"
 * }
 */

import { geolocation } from '@vercel/functions';
import { NextResponse } from 'next/server';

export interface GeoResponse {
  city: string;
  country: string;
  region: string;
}

export async function GET(request: Request) {
  const { city, country, region } = geolocation(request);

  return NextResponse.json({
    city,
    country,
    region,
  });
}
