export const QUERY_KEYS = {
  health: ['system', 'health'] as const,
  authMe: ['auth', 'me'] as const,
  hris: {
    attendanceToday: ['hris', 'attendance', 'today'] as const,
    leaveBalance: ['hris', 'leave', 'balance'] as const,
    leaves: ['hris', 'leaves'] as const,
    overtimes: ['hris', 'overtimes'] as const,
  },
  aiCenter: {
    provider: ['ai', 'provider'] as const,
    configs: ['ai', 'configs'] as const,
    prompts: (agentKey?: string) => ['ai', 'prompts', agentKey ?? 'all'] as const,
    logs: (page: number, agentKey?: string) => ['ai', 'logs', page, agentKey ?? 'all'] as const,
    memories: ['ai', 'memories'] as const,
  },
  integrations: {
    channels: ['integrations', 'channels'] as const,
    identities: ['integrations', 'identities'] as const,
    logs: (page: number, channelType?: string) =>
      ['integrations', 'logs', page, channelType ?? 'all'] as const,
  },
  demo: {
    state: ['demo', 'state'] as const,
  },
  tasks: {
    myToday: ['tasks', 'my-today'] as const,
  },
  blockers: {
    all: ['blockers'] as const,
  },
  disputes: {
    list: ['disputes', 'list'] as const,
    eligible: ['disputes', 'eligible'] as const,
  },
};
