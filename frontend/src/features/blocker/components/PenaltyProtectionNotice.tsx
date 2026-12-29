import {
  PENALTY_PROTECTION_BODY,
  PENALTY_PROTECTION_TITLE,
} from '@/features/blocker/constants/blocker-messages';

export function PenaltyProtectionNotice() {
  return (
    <aside
      aria-label="Info proteksi penalti"
      className="rounded-lg border border-pull bg-pull-soft px-4 py-3"
    >
      <p className="text-sm font-semibold text-ink">{PENALTY_PROTECTION_TITLE}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{PENALTY_PROTECTION_BODY}</p>
    </aside>
  );
}
