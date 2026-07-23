'use client';

import { useActionState } from 'react';
import { register } from '@/lib/auth-actions';

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(register, undefined);

  return (
    <div className="mx-auto mt-16 max-w-sm">
      <h1 className="mb-6 text-2xl font-semibold">Create an account</h1>
      <form action={formAction} className="flex flex-col gap-4">
        <input name="firstName" placeholder="First name" required className="rounded border px-3 py-2" />
        <input name="lastName" placeholder="Last name" required className="rounded border px-3 py-2" />
        <input name="email" type="email" placeholder="Email" required className="rounded border px-3 py-2" />
        <input name="password" type="password" placeholder="Password" required minLength={8} className="rounded border px-3 py-2" />
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending ? 'Signing up...' : 'Sign up'}
        </button>
      </form>
    </div>
  );
}