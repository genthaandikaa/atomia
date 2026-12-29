import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getDisputes } from '@/features/dispute/api/getDisputes.api';
import { getEligibleViolations } from '@/features/dispute/api/getEligibleViolations.api';
import { submitDispute } from '@/features/dispute/api/submitDispute.api';
import { DISPUTE_SUCCESS_MESSAGE } from '@/features/dispute/constants/dispute-messages';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useDisputes() {
  return useQuery({
    queryKey: QUERY_KEYS.disputes.list,
    queryFn: getDisputes,
  });
}

export function useEligibleViolations(enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.disputes.eligible,
    queryFn: getEligibleViolations,
    enabled,
  });
}

export function useSubmitDispute() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: submitDispute,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.disputes.list });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.disputes.eligible });
      pushToast(DISPUTE_SUCCESS_MESSAGE, ToastVariant.Success);
    },
  });
}
