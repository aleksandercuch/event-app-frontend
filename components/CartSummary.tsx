'use client';

import { useState } from 'react';
import { Category } from '@/lib/types';
import { createOrderAndCheckout } from '@/lib/order-actions';

const PRICE_PER_ENTRY = 25.0; // TODO: ADD TO BACKEND SITE

export function CartSummary({ categories }: { categories: Category[] }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = categories.length * PRICE_PER_ENTRY;

  async function handleCheckout() {
    setIsSubmitting(true);
    setError(null);

    const result = await createOrderAndCheckout(categories.map((c) => c.id));

    if ('error' in result) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }

    window.location.href = result.checkoutUrl;
  }

  return (
    <div className="flex flex-col gap-4">
      {categories.map((category) => (
        <div key={category.id} className="flex justify-between rounded border p-3">
          <span className="capitalize">
            {category.weapon} · {category.ageGroup}
          </span>
          <span>${PRICE_PER_ENTRY.toFixed(2)}</span>
        </div>
      ))}

      <div className="flex justify-between border-t pt-4 font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        onClick={handleCheckout}
        disabled={isSubmitting}
        className="rounded bg-blue-600 px-4 py-3 text-white disabled:opacity-50"
      >
        {isSubmitting ? 'Redirecting to payment...' : 'Proceed to payment'}
      </button>
    </div>
  );
}