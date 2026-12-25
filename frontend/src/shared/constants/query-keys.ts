export const QUERY_KEYS = {
  health: ['health'] as const,
  hris: {
    attendanceToday: ['hris', 'attendance', 'today'] as const,
    leaveBalance: ['hris', 'leaves', 'balance'] as const,
    leaves: ['hris', 'leaves'] as const,
    overtimes: ['hris', 'overtimes'] as const,
  },
} as const;
