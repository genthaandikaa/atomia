import { LEADERBOARD_TOP_COUNT } from '@/features/leaderboard/constants/leaderboard-messages';

export function RankBadge({ rank }: { rank: number }) {
  const isTop = rank <= LEADERBOARD_TOP_COUNT;
  return (
    <span
      className={
        isTop
          ? 'inline-flex size-8 items-center justify-center rounded-full bg-brand font-mono text-sm font-semibold text-white tabular-nums'
          : 'inline-flex size-8 items-center justify-center rounded-full border border-border bg-canvas font-mono text-sm font-semibold text-ink-secondary tabular-nums'
      }
      aria-label={`Peringkat ${rank}`}
    >
      {rank}
    </span>
  );
}
