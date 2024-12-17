import { geolocation } from '@vercel/functions';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { city, country, region } = geolocation(request);

  return NextResponse.json({
    city,
    country,
    region,
  });
}
