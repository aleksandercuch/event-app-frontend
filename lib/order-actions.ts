'use server';

import { apiClient, ApiError } from '@/lib/api-client';
import { Order } from '@/lib/types';

type CheckoutResult = { checkoutUrl: string } | { error: string };

export async function createOrderAndCheckout(
  categoryIds: string[],
): Promise<CheckoutResult> {
  try {
    const order = await apiClient.post<Order>('/orders', { categoryIds });
    const { checkoutUrl } = await apiClient.post<{ checkoutUrl: string }>(
      `/orders/${order.id}/checkout`,
    );
    return { checkoutUrl };
  } catch (err) {
    if (err instanceof ApiError) {
      return { error: err.message };
    }
    return { error: 'Something went wrong. Please try again.' };
  }
}