'use client';

import { useState } from 'react';
import { Card, CardBody, CardHeader } from '@nextui-org/card';
import { Input } from '@nextui-org/input';
import { Button } from '@nextui-org/button';

export const StripePaymentForm = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue =
        value
          .replace(/\s/g, '')
          .match(/.{1,4}/g)
          ?.join(' ') || value;
    }
    // Format expiry date with slash
    if (name === 'expiry') {
      formattedValue = value
        .replace(/\D/g, '')
        .replace(/(\d{2})(\d)/, '$1/$2')
        .slice(0, 5);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // This is where you'd integrate with your Stripe backend
      // Example: const response = await fetch('/api/create-payment-intent', {...})
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulated API call
      console.log('Payment processed');
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-md">Payment Details</p>
        </div>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="rounded-md border border-danger-200 bg-danger-50 px-4 py-2 text-sm text-danger-600">{error}</div>}

          <Input
            label="Name on Card"
            placeholder="John Doe"
            name="cardName"
            value={formData.cardName}
            onChange={handleChange}
            isRequired
            variant="bordered"
          />

          <Input
            label="Card Number"
            placeholder="1234 5678 9012 3456"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            isRequired
            maxLength={19}
            variant="bordered"
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Expiry Date"
              placeholder="MM/YY"
              name="expiry"
              value={formData.expiry}
              onChange={handleChange}
              isRequired
              maxLength={5}
              variant="bordered"
            />

            <Input
              label="CVC"
              placeholder="123"
              name="cvc"
              value={formData.cvc}
              onChange={handleChange}
              isRequired
              maxLength={3}
              type="password"
              variant="bordered"
            />
          </div>

          <Button color="primary" onClick={handleSubmit} isLoading={loading} className="w-full">
            {loading ? 'Processing...' : 'Pay Now'}
          </Button>
        </form>
      </CardBody>
    </Card>
  );
};
