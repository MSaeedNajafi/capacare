import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Received request body:', body);

    // Create a Checkout Session instead of a PaymentIntent
    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: body.currency || 'usd',
            product_data: {
              name: 'Pro Membership',
            },
            unit_amount: body.amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      // Todo (Eemeli): Use env variable for url
      return_url: `http://localhost:3000/donate/success?session_id={CHECKOUT_SESSION_ID}`,
    });

    return NextResponse.json({
      client_secret: session.client_secret,
    });
  } catch (error) {
    console.error('Stripe API error:', error);
    return NextResponse.json(
      {
        error: 'Internal Server Error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 },
    );
  }
}
