export type NotificationChannel = 'in_app' | 'email' | 'telegram' | 'whatsapp';

export interface NotificationPreferenceRow {
  category: string;
  in_app: boolean;
  email: boolean;
  telegram: boolean;
  whatsapp: boolean;
}

export interface UpdatePreferencePayload {
  category: string;
  channel: NotificationChannel;
  enabled: boolean;
}
