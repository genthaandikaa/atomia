export const LeaveType = {
  Annual: 'annual',
  Sick: 'sick',
  Permit: 'permit',
} as const;

export type LeaveTypeValue = (typeof LeaveType)[keyof typeof LeaveType];

export const LEAVE_TYPE_OPTIONS = [
  { value: LeaveType.Annual, label: 'Cuti Tahunan' },
  { value: LeaveType.Sick, label: 'Cuti Sakit' },
  { value: LeaveType.Permit, label: 'Izin' },
] as const;

export const ATTACHMENT_MIME_TYPES: readonly string[] = [
  'application/pdf',
  'image/jpeg',
  'image/png',
];

export const MAX_ATTACHMENT_MB = 5;
export const MAX_ATTACHMENT_BYTES = MAX_ATTACHMENT_MB * 1024 * 1024;
