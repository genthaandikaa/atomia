export const QUERY_KEYS = {
  health: ['system', 'health'] as const,
  authMe: ['auth', 'me'] as const,
  hris: {
    attendanceToday: ['hris', 'attendance', 'today'] as const,
    leaveBalance: ['hris', 'leave', 'balance'] as const,
    leaves: ['hris', 'leaves'] as const,
    overtimes: ['hris', 'overtimes'] as const,
  },
};
