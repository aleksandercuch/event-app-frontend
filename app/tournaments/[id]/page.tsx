import { apiClient } from '@/lib/api-client';
import { getCurrentUser } from '@/lib/auth';
import { Tournament } from '@/lib/types';
import { CategoryList } from '@/components/CategoryList';

export default async function TournamentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = await apiClient.get<Tournament>(`/tournaments/${id}`);
  const user = await getCurrentUser();

  return (
    <div className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold">{tournament.name}</h1>
      <p className="mt-1 text-gray-600">
        {new Date(tournament.startDate).toLocaleDateString()} · {tournament.location}
      </p>

      <h2 className="mt-8 mb-4 text-lg font-medium">Categories</h2>
      <CategoryList
        categories={tournament.categories ?? []}
        isLoggedIn={!!user}
      />
    </div>
  );
}