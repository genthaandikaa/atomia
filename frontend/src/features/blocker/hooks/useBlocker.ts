import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getMyTodayTasks } from '@/features/blocker/api/getMyTodayTasks.api';
import { reportBlocker } from '@/features/blocker/api/reportBlocker.api';
import { BLOCKER_SUCCESS_MESSAGE } from '@/features/blocker/constants/blocker-messages';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useMyTodayTasks(enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.tasks.myToday,
    queryFn: getMyTodayTasks,
    enabled,
  });
}

export function useReportBlocker() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: reportBlocker,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.blockers.all });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tasks.myToday });
      pushToast(BLOCKER_SUCCESS_MESSAGE, ToastVariant.Success);
    },
  });
}
