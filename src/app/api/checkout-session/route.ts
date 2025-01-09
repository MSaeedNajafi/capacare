/**
 * Retrieves the status of a Stripe checkout session
 *
 * This endpoint accepts a GET request with a 'session_id' query parameter and returns
 * details about the associated Stripe checkout session. It provides the session's
 * current status, customer email, and payment status.
 *
 * @param request - NextRequest containing the session_id query parameter
 * @returns {Object} JSON response with session details or error message
 *   Success: { status, customer_email, payment_status }
 *   Error: { error } with appropriate status code (400 for missing session_id, 500 for server errors)
 *
 * @example
 * GET /api/checkout/status?session_id=cs_test_...
 */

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
