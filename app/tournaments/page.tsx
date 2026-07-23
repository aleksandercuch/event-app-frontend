import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { Tournament } from '@/lib/types';

export default async function TournamentsPage() {
  const tournaments = await apiClient.get<Tournament[]>('/tournaments');

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Upcoming tournaments</h1>
      {tournaments.length === 0 && (
        <p className="text-gray-500">No tournaments yet — check back soon.</p>
      )}
      <div className="flex flex-col gap-4">
        {tournaments.map((tournament) => (
          <Link
            key={tournament.id}
            href={`/tournaments/${tournament.id}`}
            className="rounded border p-4 hover:border-blue-500"
          >
            <h2 className="text-lg font-medium">{tournament.name}</h2>
            <p className="text-sm text-gray-600">
              {new Date(tournament.startDate).toLocaleDateString()} · {tournament.location}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}