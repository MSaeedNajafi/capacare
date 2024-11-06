import { NextResponse } from 'next/server';
import { getServerStripe } from '@/utils/stripe/get-server-stripe';
import type Stripe from 'stripe';
import type { NextRequest } from 'next/server';

type PaymentType = 'one-time' | 'monthly';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const paymentType: PaymentType = body.paymentType || 'one-time';
    const stripe = getServerStripe();

    let productId: string;
    if (paymentType === 'monthly') {
      const product = await stripe.products.create({
        name: 'Capacare Monthly Donation',
        type: 'service',
      });
      productId = product.id;
    }

    const baseSessionConfig: Partial<Stripe.Checkout.SessionCreateParams> = {
      ui_mode: 'embedded',
      payment_method_types: ['card', 'ideal', 'sofort'],
      return_url: `${process.env.NEXT_PUBLIC_FRONTEND_BASE_URL}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
    };

    let sessionConfig: Stripe.Checkout.SessionCreateParams;

    if (paymentType === 'monthly') {
      sessionConfig = {
        ...baseSessionConfig,
        mode: 'subscription',
        line_items: [
          {
            price_data: {
              currency: body.currency || 'eur',
              product: productId!,
              unit_amount: body.amount,
              recurring: {
                interval: 'month',
              },
            },
            quantity: 1,
          },
        ],
      };
    } else {
      sessionConfig = {
        ...baseSessionConfig,
        mode: 'payment',
        line_items: [
          {
            price_data: {
              currency: body.currency || 'eur',
              product_data: {
                name: 'Capacare One-time Donation',
              },
              unit_amount: body.amount,
            },
            quantity: 1,
          },
        ],
      };
    }

    const session = await stripe.checkout.sessions.create(sessionConfig);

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
