import { apiClient } from '@/lib/api-client';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Category, Tournament } from '@/lib/types';
import { CartSummary } from '@/components/CartSummary';

export default async function CartPage({
  searchParams,
}: {
  searchParams: Promise<{ categories?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const { categories: categoriesParam } = await searchParams;
  const categoryIds = categoriesParam ? categoriesParam.split(',').filter(Boolean) : [];

  if (categoryIds.length === 0) {
    return (
      <div className="mx-auto max-w-2xl p-8">
        <p className="text-gray-500">Your cart is empty.</p>
      </div>
    );
  }

  const tournaments = await apiClient.get<Tournament[]>('/tournaments');
  const allCategories = tournaments.flatMap((t) => t.categories ?? []);
  const selectedCategories = allCategories.filter((c) =>
    categoryIds.includes(c.id),
  );

  return (
    <div className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Your cart</h1>
      <CartSummary categories={selectedCategories} />
    </div>
  );
}