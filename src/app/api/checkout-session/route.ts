import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getServerStripe } from '@/utils/stripe/get-server-stripe';

export async function GET(request: NextRequest) {
  const searchParams = new URL(request.url).searchParams;
  const sessionId = searchParams.get('session_id');

  if (!sessionId) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 });
  }

  try {
    const session = await getServerStripe().checkout.sessions.retrieve(sessionId);

    return NextResponse.json({
      status: session.status,
      customer_email: session.customer_details?.email,
      payment_status: session.payment_status,
    });
  } catch (error) {
    console.error('Error retrieving checkout session:', error);
    return NextResponse.json({ error: 'Error retrieving session' }, { status: 500 });
  }
}
