export type LedgerEntryType = 'achievement' | 'violation' | 'dispute_revocation';

export type LedgerFilter = 'all' | 'achievement' | 'violation';

export interface LedgerEntry {
  id: number;
  entry_type: LedgerEntryType;
  points_delta: number;
  running_balance: number;
  description: string;
  is_revoked: boolean;
  created_at: string;
}

export interface LedgerData {
  month_label: string;
  achievement_total: number;
  violation_total: number;
  entries: LedgerEntry[];
}

export type WarningLetterLevel = 'sp1' | 'sp2' | 'sp3';
export type WarningLetterStatus = 'draft' | 'issued' | 'acknowledged';

export interface WarningLetter {
  id: number;
  level: WarningLetterLevel;
  status: WarningLetterStatus;
  issued_at: string | null;
  acknowledged_at: string | null;
}

export type WarningStatusKey = 'safe' | 'notice' | 'sp1' | 'sp2' | 'sp3';

export interface WarningStatus {
  key: WarningStatusKey;
  label: string;
  hint: string;
  nextThreshold: number | null;
  remainingToNext: number | null;
}
