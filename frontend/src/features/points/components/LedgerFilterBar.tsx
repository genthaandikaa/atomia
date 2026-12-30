import { LEDGER_FILTER_LABEL } from '@/features/points/constants/points-messages';
import type { LedgerFilter } from '@/features/points/types/points.type';

const FILTERS: readonly LedgerFilter[] = ['all', 'achievement', 'violation'];

interface LedgerFilterBarProps {
  value: LedgerFilter;
  onChange: (next: LedgerFilter) => void;
}

export function LedgerFilterBar({ value, onChange }: LedgerFilterBarProps) {
  return (
    <div role="group" aria-label="Filter riwayat poin" className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
          className={
            value === filter
              ? 'rounded-full border border-brand bg-brand px-3.5 py-1.5 text-sm font-medium text-white'
              : 'rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-ink-secondary hover:border-brand'
          }
        >
          {LEDGER_FILTER_LABEL[filter]}
        </button>
      ))}
    </div>
  );
}
