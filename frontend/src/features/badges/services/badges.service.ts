import type { BadgeItem, SplitBadges } from '@/features/badges/types/badges.type';

/** Lencana yang sudah diraih diurutkan terbaru dulu; sisanya mengikuti urutan server. */
export function splitBadges(badges: readonly BadgeItem[]): SplitBadges {
  const earned = badges
    .filter((badge) => badge.awarded_at !== null)
    .sort((a, b) => Date.parse(b.awarded_at ?? '') - Date.parse(a.awarded_at ?? ''));
  const locked = badges.filter((badge) => badge.awarded_at === null);
  return { earned, locked };
}

export function formatAwardedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}
