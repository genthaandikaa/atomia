import { useMemo } from 'react';
import { LeaderboardTable } from '@/features/leaderboard/components/LeaderboardTable';
import {
  LEADERBOARD_EMPTY_BODY,
  LEADERBOARD_EMPTY_TITLE,
  LEADERBOARD_ERROR_BODY,
  LEADERBOARD_ERROR_TITLE,
  LEADERBOARD_LOADING_TITLE,
  LEADERBOARD_PRIVACY_NOTE,
} from '@/features/leaderboard/constants/leaderboard-messages';
import { useLeaderboard } from '@/features/leaderboard/hooks/useLeaderboard';
import {
  findOwnEntry,
  formatPoints,
  rankEntries,
} from '@/features/leaderboard/services/leaderboard.service';
import { StatePanel } from '@/shared/components/ui/StatePanel';
import { useAuthContext } from '@/shared/hooks/useAuthContext';

export function LeaderboardPanel() {
  const { user } = useAuthContext();
  const { data, isPending, isError, refetch } = useLeaderboard();
  const ranked = useMemo(() => (data ? rankEntries(data.entries) : []), [data]);

  if (isPending) {
    return <StatePanel variant="loading" title={LEADERBOARD_LOADING_TITLE} />;
  }

  if (isError) {
    return (
      <StatePanel
        variant="error"
        title={LEADERBOARD_ERROR_TITLE}
        description={LEADERBOARD_ERROR_BODY}
        onAction={() => void refetch()}
      />
    );
  }

  if (ranked.length === 0) {
    return (
      <StatePanel
        variant="empty"
        title={LEADERBOARD_EMPTY_TITLE}
        description={LEADERBOARD_EMPTY_BODY}
      />
    );
  }

  const own = findOwnEntry(ranked, user?.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">Periode {data.period_label}</p>
        {own && (
          <p className="text-sm text-ink-secondary">
            Posisimu: <span className="font-mono font-semibold text-ink tabular-nums">#{own.rank}</span>{' '}
            dengan{' '}
            <span className="font-mono font-semibold text-ok tabular-nums">
              {formatPoints(own.achievement_points)}
            </span>{' '}
            poin
          </p>
        )}
      </div>
      <LeaderboardTable entries={ranked} currentUserId={user?.id} />
      <p className="text-xs text-ink-muted">{LEADERBOARD_PRIVACY_NOTE}</p>
    </div>
  );
}
