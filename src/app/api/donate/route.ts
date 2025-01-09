/**
 * Creates a Stripe checkout session for donations with country-specific payment methods
 *
 * This POST endpoint initializes a Stripe checkout session for either one-time or monthly donations.
 * It automatically configures payment methods and currency based on the customer's country, with
 * support for various European, American, and Asia-Pacific regions.
 *
 * @param request - NextRequest with JSON body containing:
 *   - paymentType: 'one-time' | 'monthly' (defaults to 'one-time')
 *   - country: string (ISO 2-letter code, defaults to 'NL')
 *   - amount: number (in smallest currency unit, e.g., cents)
 *
 * @returns {Object} JSON response
 *   Success: { client_secret: string }
 *   Error: { error: string, details: string } with 500 status
 *
 * Features:
 * - Country-specific payment methods (e.g., iDEAL for NL, SOFORT for DE)
 * - Automatic currency selection based on country
 * - Supports both one-time and recurring monthly donations
 * - Uses Stripe's embedded checkout mode
 *
 * @example
 * POST /api/checkout/create
 * {
 *   "paymentType": "monthly",
 *   "country": "DE",
 *   "amount": 2000  // 20.00 in local currency
 * }
 */

import { NextResponse } from 'next/server';
import { getServerStripe } from '@/utils/stripe/get-server-stripe';
import type Stripe from 'stripe';
import type { NextRequest } from 'next/server';

type PaymentType = 'one-time' | 'monthly';
type PaymentMethodType = Stripe.Checkout.SessionCreateParams.PaymentMethodType;

// Currency mapping for countries
const COUNTRY_CURRENCIES: Record<string, string> = {
  // Eurozone
  AT: 'eur',
  BE: 'eur',
  DE: 'eur',
  ES: 'eur',
  FI: 'eur',
  FR: 'eur',
  IE: 'eur',
  IT: 'eur',
  NL: 'eur',
  PT: 'eur',
  // Other European
  GB: 'gbp',
  CH: 'chf',
  DK: 'dkk',
  NO: 'nok',
  SE: 'sek',
  PL: 'pln',
  // Americas
  US: 'usd',
  CA: 'cad',
  MX: 'mxn',
  // Asia Pacific
  JP: 'jpy',
  AU: 'aud',
  NZ: 'nzd',
  SG: 'sgd',
  // Default to EUR if country not found
} as const;

const COUNTRY_PAYMENT_METHODS: Record<string, PaymentMethodType[]> = {
  NL: ['card', 'ideal', 'sofort'],
  DE: ['card', 'sofort', 'giropay', 'sepa_debit'],
  BE: ['card', 'bancontact'],
  PL: ['card', 'p24', 'blik'],
};

const getPaymentMethods = (country: string): PaymentMethodType[] => {
  return COUNTRY_PAYMENT_METHODS[country.toUpperCase()] || ['card'];
};

const getCurrencyForCountry = (country: string): string => {
  return COUNTRY_CURRENCIES[country.toUpperCase()] || 'eur';
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const paymentType: PaymentType = body.paymentType || 'one-time';
    const country: string = body.country || 'NL';
    const stripe = getServerStripe();

    // Get currency based on country, fallback to provided currency or EUR
    const currency = getCurrencyForCountry(country);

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
      payment_method_types: getPaymentMethods(country),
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
              currency,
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
              currency,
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
