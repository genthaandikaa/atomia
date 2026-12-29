import { DisputeStatusBadge } from '@/features/dispute/components/DisputeStatusBadge';
import { DISPUTE_STATUS_HINT } from '@/features/dispute/constants/dispute-options';
import { formatDisputeDateTime } from '@/features/dispute/services/dispute-time.service';
import type { DisputeListProps } from '@/features/dispute/types/dispute-components.type';

export function DisputeList({ items }: DisputeListProps) {
  return (
    <ul className="mt-4 flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.id} className="rounded-lg border border-border bg-canvas p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="text-sm font-semibold text-ink">{item.violation_title}</p>
            <DisputeStatusBadge status={item.status} />
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            Diajukan {formatDisputeDateTime(item.submitted_at)}
          </p>
          <p className="mt-2 text-sm text-ink-secondary">
            {item.decision_note ?? DISPUTE_STATUS_HINT[item.status]}
          </p>
        </li>
      ))}
    </ul>
  );
}
