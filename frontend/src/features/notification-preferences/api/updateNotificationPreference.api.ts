import type { UpdatePreferencePayload } from '@/features/notification-preferences/types/notification-preferences.type';
import { apiClient } from '@/shared/services/api';

export async function updateNotificationPreference(
  payload: UpdatePreferencePayload,
): Promise<void> {
  await apiClient.put('/notification-preferences', payload);
}
