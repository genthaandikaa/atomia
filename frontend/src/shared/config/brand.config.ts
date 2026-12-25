import { env } from '@/shared/config/env';

export const BRAND = {
  name: env.appName,
  tagline: 'Enterprise Autonomous Workforce OS',
  dispatchTime: '04:00 WIB',
  pullAheadCutoff: '15:00 WIB',
  reportDeadline: '17:00 WIB',
} as const;
