export const DisputeStatus = {
  Pending: 'pending',
  UnderReview: 'under_review',
  Accepted: 'accepted',
  Rejected: 'rejected',
  Withdrawn: 'withdrawn',
} as const;

export type DisputeStatusValue = (typeof DisputeStatus)[keyof typeof DisputeStatus];

export const DISPUTE_STATUS_LABEL: Record<DisputeStatusValue, string> = {
  pending: 'Menunggu Tinjauan',
  under_review: 'Sedang Ditinjau',
  accepted: 'Banding Diterima',
  rejected: 'Banding Ditolak',
  withdrawn: 'Banding Ditarik',
};

export const DISPUTE_STATUS_HINT: Record<DisputeStatusValue, string> = {
  pending: 'Banding belum ditinjau HRD.',
  under_review: 'HRD sedang memeriksa kronologi dan bukti.',
  accepted: 'Poin pelanggaran dicabut oleh HRD.',
  rejected: 'Buka detail untuk melihat alasan penolakan.',
  withdrawn: 'Banding ini ditarik sebelum ditinjau.',
};

export const DISPUTE_STATUS_CLASS: Record<DisputeStatusValue, string> = {
  pending: 'border-warn bg-warn-soft text-ink',
  under_review: 'border-pull bg-pull-soft text-ink',
  accepted: 'border-ok bg-ok-soft text-ink',
  rejected: 'border-danger bg-danger-soft text-ink',
  withdrawn: 'border-border bg-canvas text-ink-secondary',
};

export const DISPUTE_ATTACHMENT_MIME_TYPES: readonly string[] = [
  'application/pdf',
  'image/jpeg',
  'image/png',
];

export const DISPUTE_MAX_ATTACHMENT_MB = 5;
export const DISPUTE_MAX_ATTACHMENT_BYTES = DISPUTE_MAX_ATTACHMENT_MB * 1024 * 1024;
export const DISPUTE_WINDOW_HOURS = 48;
