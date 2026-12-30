import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getNotificationPreferences } from '@/features/notification-preferences/api/getNotificationPreferences.api';
import { updateNotificationPreference } from '@/features/notification-preferences/api/updateNotificationPreference.api';
import {
  NOTIFICATIONS_SAVED_MESSAGE,
  NOTIFICATIONS_SAVE_FAILED,
} from '@/features/notification-preferences/constants/notification-messages';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';
import { handleApiError } from '@/shared/utils/error-handler';

export function useNotificationPreferences() {
  return useQuery({
    queryKey: QUERY_KEYS.notificationPreferences.list,
    queryFn: getNotificationPreferences,
  });
}

export function useUpdateNotificationPreference() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: updateNotificationPreference,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.notificationPreferences.list });
      pushToast(NOTIFICATIONS_SAVED_MESSAGE, ToastVariant.Success);
    },
    onError: (error) => {
      pushToast(handleApiError(error, NOTIFICATIONS_SAVE_FAILED).message, ToastVariant.Error);
    },
  });
}
