import type {
  LeaderboardEntry,
  RankedEntry,
} from '@/features/leaderboard/types/leaderboard.type';

/**
 * Urutan: poin prestasi terbanyak, lalu streak terpanjang, lalu nama (A-Z).
 * Rank dihitung di klien agar tidak bergantung pada urutan dari server.
 * Nilai poin yang sama mendapat rank yang sama (rank kompetisi: 1, 2, 2, 4).
 */
export function rankEntries(entries: readonly LeaderboardEntry[]): RankedEntry[] {
  const sorted = [...entries].sort((a, b) => {
    if (b.achievement_points !== a.achievement_points) {
      return b.achievement_points - a.achievement_points;
    }
    if (b.current_streak !== a.current_streak) {
      return b.current_streak - a.current_streak;
    }
    return a.name.localeCompare(b.name, 'id');
  });

  const ranked: RankedEntry[] = [];
  sorted.forEach((entry, index) => {
    const previous = ranked[index - 1];
    const isTied =
      previous !== undefined &&
      previous.achievement_points === entry.achievement_points &&
      previous.current_streak === entry.current_streak;
    ranked.push({ ...entry, rank: isTied ? previous.rank : index + 1 });
  });
  return ranked;
}

export function findOwnEntry(
  ranked: readonly RankedEntry[],
  userId: number | undefined,
): RankedEntry | undefined {
  if (userId === undefined) {
    return undefined;
  }
  return ranked.find((entry) => entry.user_id === userId);
}

export function formatPoints(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value);
}
