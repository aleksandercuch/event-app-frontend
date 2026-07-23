'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Category } from '@/lib/types';

export function CategoryList({
  categories,
  isLoggedIn,
}: {
  categories: Category[];
  isLoggedIn: boolean;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const router = useRouter();

  function toggle(categoryId: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) next.delete(categoryId);
      else next.add(categoryId);
      return next;
    });
  }

  function goToCart() {
    const ids = Array.from(selected).join(',');
    router.push(`/cart?categories=${ids}`);
  }

  if (categories.length === 0) {
    return <p className="text-gray-500">No categories added yet.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {categories.map((category) => (
        <label
          key={category.id}
          className="flex items-center gap-3 rounded border p-3"
        >
          <input
            type="checkbox"
            checked={selected.has(category.id)}
            onChange={() => toggle(category.id)}
            disabled={!isLoggedIn}
          />
          <span className="capitalize">
            {category.weapon} · {category.ageGroup}
          </span>
          <span className="ml-auto text-sm text-gray-500">
            {category.capacity} spots
          </span>
        </label>
      ))}

      {isLoggedIn ? (
        <button
          onClick={goToCart}
          disabled={selected.size === 0}
          className="mt-2 rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-40"
        >
          Continue to cart ({selected.size})
        </button>
      ) : (
        <p className="mt-2 text-sm text-gray-600">
          <a href="/login" className="text-blue-600 underline">
            Log in
          </a>{' '}
          to register for a category.
        </p>
      )}
    </div>
  );
}