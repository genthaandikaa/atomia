export const WorkMode = {
  Office: 'office',
  Remote: 'remote',
  Field: 'field',
} as const;

export type WorkModeType = (typeof WorkMode)[keyof typeof WorkMode];

export const WORK_MODE_OPTIONS = [
  { value: WorkMode.Office, label: 'Kantor' },
  { value: WorkMode.Remote, label: 'Remote' },
  { value: WorkMode.Field, label: 'Lapangan' },
] as const;

export const AttendanceAction = {
  CheckIn: 'check-in',
  CheckOut: 'check-out',
} as const;

export type AttendanceActionType = (typeof AttendanceAction)[keyof typeof AttendanceAction];
