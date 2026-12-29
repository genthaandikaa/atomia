import { useMemo } from 'react';
import { BadgeCard } from '@/features/badges/components/BadgeCard';
import { StreakCard } from '@/features/badges/components/StreakCard';
import {
  BADGES_EARNED_HEADING,
  BADGES_EMPTY_BODY,
  BADGES_EMPTY_TITLE,
  BADGES_ERROR_BODY,
  BADGES_ERROR_TITLE,
  BADGES_LOADING_TITLE,
  BADGES_LOCKED_HEADING,
  BADGES_NONE_EARNED,
} from '@/features/badges/constants/badges-messages';
import { useMyBadges } from '@/features/badges/hooks/useBadges';
import { splitBadges } from '@/features/badges/services/badges.service';
import { StatePanel } from '@/shared/components/ui/StatePanel';

export function BadgesPanel() {
  const { data, isPending, isError, refetch } = useMyBadges();
  const split = useMemo(() => splitBadges(data?.badges ?? []), [data]);

  if (isPending) {
    return <StatePanel variant="loading" title={BADGES_LOADING_TITLE} />;
  }

  if (isError) {
    return (
      <StatePanel
        variant="error"
        title={BADGES_ERROR_TITLE}
        description={BADGES_ERROR_BODY}
        onAction={() => void refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <StreakCard streak={data.streak} />

      {data.badges.length === 0 ? (
        <StatePanel variant="empty" title={BADGES_EMPTY_TITLE} description={BADGES_EMPTY_BODY} />
      ) : (
        <>
          <section aria-labelledby="earned-heading">
            <h2 id="earned-heading" className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
              {BADGES_EARNED_HEADING}
            </h2>
            {split.earned.length === 0 ? (
              <p className="rounded-lg border border-border bg-surface p-4 text-sm text-ink-secondary">
                {BADGES_NONE_EARNED}
              </p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {split.earned.map((badge) => (
                  <BadgeCard key={badge.id} badge={badge} />
                ))}
              </ul>
            )}
          </section>

          {split.locked.length > 0 && (
            <section aria-labelledby="locked-heading">
              <h2 id="locked-heading" className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-secondary">
                {BADGES_LOCKED_HEADING}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {split.locked.map((badge) => (
                  <BadgeCard key={badge.id} badge={badge} />
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
