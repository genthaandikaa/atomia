import { PAIRING_STATUS_CLASS, PAIRING_STATUS_LABEL } from '@/features/pairing/constants/pairing-channels';
import type { PairingStatusBadgeProps } from '@/features/pairing/types/pairing-components.type';

export function PairingStatusBadge({ status }: PairingStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-semibold ${PAIRING_STATUS_CLASS[status]}`}
    >
      {PAIRING_STATUS_LABEL[status]}
    </span>
  );
}
