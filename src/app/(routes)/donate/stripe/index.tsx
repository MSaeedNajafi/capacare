import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getServerStripe } from '@/utils/stripe/get-server-stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Received request body:', body);

    // Validate the subscription type
    if (body.subscriptionType !== 'one_time' && body.subscriptionType !== 'monthly') {
      return NextResponse.json({ error: 'Invalid subscription type' }, { status: 400 });
    }

    if (body.subscriptionType === 'monthly') {
      // Create a recurring price for monthly donations
      const priceObject = await getServerStripe().prices.create({
        currency: body.currency || 'eur',
        unit_amount: body.amount,
        recurring: {
          interval: 'month',
        },
        product_data: {
          name: 'Capacare Monthly Donation',
        },
      });

      const session = await getServerStripe().checkout.sessions.create({
        ui_mode: 'embedded',
        payment_method_types: ['card', 'ideal', 'sofort', 'klarna'],
        line_items: [
          {
            price: priceObject.id,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        payment_method_collection: 'always',
        return_url: `http://localhost:3000/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      });

      return NextResponse.json({
        client_secret: session.client_secret,
      });
    } else {
      // Handle one-time payment
      const session = await getServerStripe().checkout.sessions.create({
        ui_mode: 'embedded',
        payment_method_types: ['card', 'ideal', 'sofort', 'klarna'],
        line_items: [
          {
            price_data: {
              currency: body.currency || 'eur',
              product_data: {
                name: 'Capacare One-Time Donation',
              },
              unit_amount: body.amount,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        return_url: `http://localhost:3000/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      });

      return NextResponse.json({
        client_secret: session.client_secret,
      });
    }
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
