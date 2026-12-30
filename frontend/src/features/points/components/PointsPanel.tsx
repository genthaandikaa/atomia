import { useState } from 'react';
import { LedgerFilterBar } from '@/features/points/components/LedgerFilterBar';
import { LedgerList } from '@/features/points/components/LedgerList';
import { WarningLettersList } from '@/features/points/components/WarningLettersList';
import { WarningStatusCard } from '@/features/points/components/WarningStatusCard';
import {
  POINTS_EMPTY_BODY,
  POINTS_EMPTY_TITLE,
  POINTS_ERROR_BODY,
  POINTS_ERROR_TITLE,
  POINTS_FILTER_EMPTY,
  POINTS_LOADING_TITLE,
} from '@/features/points/constants/points-messages';
import { usePointsLedger } from '@/features/points/hooks/usePoints';
import { filterEntries } from '@/features/points/services/points.service';
import type { LedgerFilter } from '@/features/points/types/points.type';
import { StatePanel } from '@/shared/components/ui/StatePanel';

export function PointsPanel() {
  const [filter, setFilter] = useState<LedgerFilter>('all');
  const { data, isPending, isError, refetch } = usePointsLedger();

  if (isPending) {
    return <StatePanel variant="loading" title={POINTS_LOADING_TITLE} />;
  }

  if (isError) {
    return (
      <StatePanel
        variant="error"
        title={POINTS_ERROR_TITLE}
        description={POINTS_ERROR_BODY}
        onAction={() => void refetch()}
      />
    );
  }

  const visible = filterEntries(data.entries, filter);

  return (
    <div className="space-y-6">
      <WarningStatusCard violationTotal={data.violation_total} />

      <section aria-labelledby="ledger-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="ledger-heading" className="text-base font-semibold text-ink">
              Buku Besar Poin · {data.month_label}
            </h2>
            <p className="mt-0.5 text-sm text-ink-secondary">
              Prestasi{' '}
              <span className="font-mono font-semibold text-ok tabular-nums">
                +{data.achievement_total}
              </span>{' '}
              · Pelanggaran{' '}
              <span className="font-mono font-semibold text-danger tabular-nums">
                {data.violation_total}
              </span>
            </p>
          </div>
          <LedgerFilterBar value={filter} onChange={setFilter} />
        </div>

        {data.entries.length === 0 ? (
          <StatePanel variant="empty" title={POINTS_EMPTY_TITLE} description={POINTS_EMPTY_BODY} />
        ) : visible.length === 0 ? (
          <p className="rounded-lg border border-border bg-surface p-4 text-sm text-ink-secondary">
            {POINTS_FILTER_EMPTY}
          </p>
        ) : (
          <LedgerList entries={visible} />
        )}
      </section>

      <WarningLettersList />
    </div>
  );
}
