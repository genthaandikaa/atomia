export const BlockerCategory = {
  Technical: 'technical',
  Access: 'access',
  Dependency: 'dependency',
  Requirement: 'requirement',
  Other: 'other',
} as const;

export type BlockerCategoryValue = (typeof BlockerCategory)[keyof typeof BlockerCategory];

export const BLOCKER_CATEGORY_OPTIONS = [
  { value: BlockerCategory.Technical, label: 'Kendala Teknis' },
  { value: BlockerCategory.Access, label: 'Akses atau Izin' },
  { value: BlockerCategory.Dependency, label: 'Menunggu Pekerjaan Orang Lain' },
  { value: BlockerCategory.Requirement, label: 'Kebutuhan Belum Jelas' },
  { value: BlockerCategory.Other, label: 'Lainnya' },
] as const;

export const BlockerUrgency = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type BlockerUrgencyValue = (typeof BlockerUrgency)[keyof typeof BlockerUrgency];

export const BLOCKER_URGENCY_OPTIONS = [
  { value: BlockerUrgency.Low, label: 'Rendah' },
  { value: BlockerUrgency.Medium, label: 'Sedang' },
  { value: BlockerUrgency.High, label: 'Tinggi' },
] as const;

export const BLOCKER_URGENCY_HINT: Record<BlockerUrgencyValue, string> = {
  low: 'Pekerjaan tetap jalan, tapi lebih lambat.',
  medium: 'Sebagian pekerjaan tertahan.',
  high: 'Pekerjaan berhenti total.',
};
