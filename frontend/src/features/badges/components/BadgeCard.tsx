import { Lock } from 'lucide-react';
import { BadgeIcon } from '@/features/badges/components/BadgeIcon';
import { BADGES_LOCKED_LABEL } from '@/features/badges/constants/badges-messages';
import { formatAwardedDate } from '@/features/badges/services/badges.service';
import type { BadgeItem } from '@/features/badges/types/badges.type';

export function BadgeCard({ badge }: { badge: BadgeItem }) {
  const isEarned = badge.awarded_at !== null;
  return (
    <li
      className={
        isEarned
          ? 'flex gap-3 rounded-lg border border-border bg-surface p-4'
          : 'flex gap-3 rounded-lg border border-dashed border-border bg-canvas p-4'
      }
    >
      <span
        className={
          isEarned
            ? 'flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand'
            : 'flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-ink-muted'
        }
      >
        {isEarned ? <BadgeIcon name={badge.icon_name} className="size-5" /> : <Lock aria-hidden="true" className="size-5" />}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{badge.name}</p>
        {badge.description && (
          <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{badge.description}</p>
        )}
        <p className="mt-1.5 text-xs font-medium text-ink-muted">
          {isEarned && badge.awarded_at
            ? `Diraih ${formatAwardedDate(badge.awarded_at)}`
            : BADGES_LOCKED_LABEL}
        </p>
      </div>
    </li>
  );
}
