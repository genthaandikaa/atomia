import { Lock } from 'lucide-react';
import {
  POINTS_PRIVACY_NOTE,
  WARNING_STATUS_CLASS,
} from '@/features/points/constants/points-messages';
import { resolveWarningStatus } from '@/features/points/services/points.service';

export function WarningStatusCard({ violationTotal }: { violationTotal: number }) {
  const status = resolveWarningStatus(violationTotal);
  return (
    <section
      aria-labelledby="warning-status-heading"
      className="rounded-[10px] border border-border bg-surface p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="warning-status-heading" className="text-base font-semibold text-ink">
            Status Peringatan Bulan Ini
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">{status.hint}</p>
        </div>
        <span
          className={`rounded-full border px-3 py-1 text-sm font-semibold ${WARNING_STATUS_CLASS[status.key]}`}
        >
          {status.label}
        </span>
      </div>
      <p className="mt-4 text-sm text-ink-secondary">
        Poin pelanggaran bulan ini:{' '}
        <span className="font-mono font-semibold text-ink tabular-nums">{violationTotal}</span>
        {status.remainingToNext !== null && status.nextThreshold !== null && (
          <>
            {' '}
            · {status.remainingToNext} poin lagi sampai ambang berikutnya ({status.nextThreshold})
          </>
        )}
      </p>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-muted">
        <Lock aria-hidden="true" className="size-3.5" />
        {POINTS_PRIVACY_NOTE}
      </p>
    </section>
  );
}
