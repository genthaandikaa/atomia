import {
  LEDGER_TYPE_CLASS,
  LEDGER_TYPE_LABEL,
} from '@/features/points/constants/points-messages';
import { formatLedgerDate, formatSignedPoints } from '@/features/points/services/points.service';
import type { LedgerEntry } from '@/features/points/types/points.type';

export function LedgerList({ entries }: { entries: readonly LedgerEntry[] }) {
  return (
    <ul className="divide-y divide-border rounded-[10px] border border-border bg-surface">
      {entries.map((entry) => (
        <li key={entry.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${LEDGER_TYPE_CLASS[entry.entry_type]}`}
          >
            {LEDGER_TYPE_LABEL[entry.entry_type]}
          </span>
          <div className="min-w-0 flex-1">
            <p
              className={
                entry.is_revoked
                  ? 'text-sm text-ink-muted line-through'
                  : 'text-sm font-medium text-ink'
              }
            >
              {entry.description}
            </p>
            <p className="text-xs text-ink-secondary">
              {formatLedgerDate(entry.created_at)}
              {entry.is_revoked && ' · Dibatalkan'}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm font-semibold text-ink tabular-nums">
              {formatSignedPoints(entry)}
            </p>
            <p className="text-xs text-ink-muted">
              Saldo <span className="font-mono tabular-nums">{entry.running_balance}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
