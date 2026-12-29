import { RankBadge } from '@/features/leaderboard/components/RankBadge';
import { formatPoints } from '@/features/leaderboard/services/leaderboard.service';
import type { RankedEntry } from '@/features/leaderboard/types/leaderboard.type';

interface LeaderboardTableProps {
  entries: readonly RankedEntry[];
  currentUserId: number | undefined;
}

export function LeaderboardTable({ entries, currentUserId }: LeaderboardTableProps) {
  return (
    <ol className="divide-y divide-border rounded-[10px] border border-border bg-surface">
      {entries.map((entry) => {
        const isOwn = entry.user_id === currentUserId;
        return (
          <li
            key={entry.user_id}
            aria-current={isOwn ? 'true' : undefined}
            className={
              isOwn
                ? 'flex flex-wrap items-center gap-4 bg-brand-soft px-4 py-3'
                : 'flex flex-wrap items-center gap-4 px-4 py-3'
            }
          >
            <RankBadge rank={entry.rank} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">
                {entry.name}
                {isOwn && <span className="ml-2 text-xs font-medium text-brand">Kamu</span>}
              </p>
              <p className="truncate text-xs text-ink-secondary">
                {entry.department_name ?? 'Tanpa divisi'}
              </p>
            </div>
            <dl className="flex items-center gap-6 text-right">
              <div>
                <dt className="text-xs text-ink-muted">Streak</dt>
                <dd className="font-mono text-sm font-semibold text-ink tabular-nums">
                  {entry.current_streak} hari
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Poin prestasi</dt>
                <dd className="font-mono text-sm font-semibold text-ok tabular-nums">
                  {formatPoints(entry.achievement_points)}
                </dd>
              </div>
            </dl>
          </li>
        );
      })}
    </ol>
  );
}
