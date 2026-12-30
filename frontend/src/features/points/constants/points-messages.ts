import type { LedgerEntryType, LedgerFilter, WarningLetterLevel, WarningStatusKey } from '@/features/points/types/points.type';

export const POINTS_TITLE = 'Performa Saya';
export const POINTS_SUBTITLE =
  'Riwayat poin prestasi dan pelanggaranmu, beserta status peringatan bulan ini.';
export const POINTS_PRIVACY_NOTE =
  'Halaman ini privat. Hanya kamu dan HRD yang dapat melihat poin pelanggaran dan status peringatanmu.';
export const POINTS_LOADING_TITLE = 'Memuat riwayat poin...';
export const POINTS_ERROR_TITLE = 'Riwayat poin belum bisa ditampilkan';
export const POINTS_ERROR_BODY = 'Muat ulang untuk mencoba lagi.';
export const POINTS_EMPTY_TITLE = 'Belum ada riwayat poin';
export const POINTS_EMPTY_BODY = 'Poin yang dicatat bulan ini akan tampil di sini.';
export const POINTS_FILTER_EMPTY = 'Tidak ada catatan untuk filter ini.';
export const LETTERS_HEADING = 'Surat Peringatan';
export const LETTERS_EMPTY = 'Belum ada surat peringatan. Pertahankan ritme kerjamu.';
export const LETTERS_ERROR = 'Surat peringatan belum bisa dimuat.';

export const LEDGER_FILTER_LABEL: Readonly<Record<LedgerFilter, string>> = {
  all: 'Semua',
  achievement: 'Prestasi',
  violation: 'Pelanggaran',
};

export const LEDGER_TYPE_LABEL: Readonly<Record<LedgerEntryType, string>> = {
  achievement: 'Prestasi',
  violation: 'Pelanggaran',
  dispute_revocation: 'Poin Dibatalkan',
};

export const LEDGER_TYPE_CLASS: Readonly<Record<LedgerEntryType, string>> = {
  achievement: 'bg-ok-soft text-ok',
  violation: 'bg-danger-soft text-danger',
  dispute_revocation: 'bg-pull-soft text-pull',
};

export const WARNING_LEVEL_LABEL: Readonly<Record<WarningLetterLevel, string>> = {
  sp1: 'SP1',
  sp2: 'SP2',
  sp3: 'SP3',
};

export const WARNING_STATUS_CLASS: Readonly<Record<WarningStatusKey, string>> = {
  safe: 'border-ok bg-ok-soft text-ok',
  notice: 'border-warn bg-warn-soft text-warn',
  sp1: 'border-danger bg-danger-soft text-danger',
  sp2: 'border-danger bg-danger-soft text-danger',
  sp3: 'border-danger bg-danger-soft text-danger',
};
