import type { NotificationPreferenceRow } from '@/features/notification-preferences/types/notification-preferences.type';
import { apiClient } from '@/shared/services/api';
import type { ApiSuccessResponse } from '@/shared/types/api-response.type';

export async function getNotificationPreferences(): Promise<NotificationPreferenceRow[]> {
  const response = await apiClient.get<ApiSuccessResponse<NotificationPreferenceRow[]>>(
    '/notification-preferences',
  );
  return response.data.data;
}
