import Stripe from 'stripe';
import { ENV } from './_core/env';

if (!ENV.stripeSecretKey) {
  throw new Error('STRIPE_SECRET_KEY is not configured');
}

export const stripe = new Stripe(ENV.stripeSecretKey, {
  apiVersion: '2025-10-29.clover',
});

export const SHIPPING_RATES = {
  standard: { name: 'Standard Shipping (5-7 business days)', price: 800 }, // $8.00 in cents
  express: { name: 'Express Shipping (2-3 business days)', price: 1500 }, // $15.00
  overnight: { name: 'Overnight Shipping (1 business day)', price: 3500 }, // $35.00
} as const;

export const FREE_SHIPPING_THRESHOLD = 4000; // $40.00 in cents
