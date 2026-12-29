import { DISPUTE_STATUS_CLASS, DISPUTE_STATUS_LABEL } from '@/features/dispute/constants/dispute-options';
import type { DisputeStatusBadgeProps } from '@/features/dispute/types/dispute-components.type';

export function DisputeStatusBadge({ status }: DisputeStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-semibold ${DISPUTE_STATUS_CLASS[status]}`}
    >
      {DISPUTE_STATUS_LABEL[status]}
    </span>
  );
}
