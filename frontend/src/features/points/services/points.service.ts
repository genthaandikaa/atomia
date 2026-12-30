import type {
  LedgerEntry,
  LedgerFilter,
  WarningLetter,
  WarningStatus,
} from '@/features/points/types/points.type';

/** Ambang bulanan sesuai PRD FR-5.3: 0-15 Aman, 16-30 Notice, 31-50 SP1, 51-75 SP2, >75 SP3. */
const TIERS = [
  { max: 15, key: 'safe', label: 'Aman', hint: 'Poin pelanggaranmu masih di batas aman.' },
  { max: 30, key: 'notice', label: 'Notice', hint: 'Pemberitahuan awal. Belum ada surat peringatan.' },
  { max: 50, key: 'sp1', label: 'SP1', hint: 'Poin masuk ambang Surat Peringatan 1. HRD yang meninjau dan menerbitkan.' },
  { max: 75, key: 'sp2', label: 'SP2', hint: 'Poin masuk ambang Surat Peringatan 2. HRD yang meninjau dan menerbitkan.' },
  { max: Number.POSITIVE_INFINITY, key: 'sp3', label: 'SP3', hint: 'Poin masuk ambang Surat Peringatan 3. HRD yang meninjau dan menerbitkan.' },
] as const;

export function resolveWarningStatus(violationTotal: number): WarningStatus {
  const safeTotal = Math.max(0, violationTotal);
  const tier = TIERS.find((item) => safeTotal <= item.max) ?? TIERS[TIERS.length - 1];
  const hasNext = Number.isFinite(tier.max);
  return {
    key: tier.key,
    label: tier.label,
    hint: tier.hint,
    nextThreshold: hasNext ? tier.max + 1 : null,
    remainingToNext: hasNext ? tier.max + 1 - safeTotal : null,
  };
}

export function filterEntries(
  entries: readonly LedgerEntry[],
  filter: LedgerFilter,
): LedgerEntry[] {
  if (filter === 'all') {
    return [...entries];
  }
  if (filter === 'achievement') {
    return entries.filter((entry) => entry.entry_type === 'achievement');
  }
  return entries.filter((entry) => entry.entry_type !== 'achievement');
}

export function formatSignedPoints(entry: LedgerEntry): string {
  const value = Math.abs(entry.points_delta);
  return entry.entry_type === 'dispute_revocation' ? `-${value}` : `+${value}`;
}

/** Draf belum boleh terlihat oleh karyawan. */
export function visibleLetters(letters: readonly WarningLetter[]): WarningLetter[] {
  return letters.filter((letter) => letter.status !== 'draft');
}

export function formatLedgerDate(value: string | null): string {
  if (!value) {
    return '-';
  }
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
