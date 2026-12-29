import { Flame } from 'lucide-react';
import { EARLY_BIRD_EXPLANATION } from '@/features/badges/constants/badges-messages';
import type { StreakSummary } from '@/features/badges/types/badges.type';

export function StreakCard({ streak }: { streak: StreakSummary }) {
  return (
    <section
      aria-labelledby="streak-heading"
      className="rounded-[10px] border border-border bg-surface p-6"
    >
      <div className="flex items-center gap-2">
        <Flame aria-hidden="true" className="size-5 text-warn" />
        <h2 id="streak-heading" className="text-base font-semibold text-ink">
          Streak
        </h2>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-canvas px-4 py-3">
          <dt className="text-xs font-medium text-ink-secondary">Streak saat ini</dt>
          <dd className="mt-1 font-mono text-xl font-semibold text-ink tabular-nums">
            {streak.current_streak} hari
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-canvas px-4 py-3">
          <dt className="text-xs font-medium text-ink-secondary">Rekor terpanjang</dt>
          <dd className="mt-1 font-mono text-xl font-semibold text-ink tabular-nums">
            {streak.longest_streak} hari
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-pull-soft px-4 py-3">
          <dt className="text-xs font-medium text-ink-secondary">Early Bird streak</dt>
          <dd className="mt-1 font-mono text-xl font-semibold text-pull tabular-nums">
            {streak.early_bird_streak} hari
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-ink-muted">{EARLY_BIRD_EXPLANATION}</p>
    </section>
  );
}
