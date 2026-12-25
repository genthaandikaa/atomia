import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getLeaveBalance } from '@/features/hris/api/getLeaveBalance.api';
import { submitLeaveRequest } from '@/features/hris/api/submitLeaveRequest.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useLeaveBalance(enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.hris.leaveBalance,
    queryFn: getLeaveBalance,
    enabled,
  });
}

export function useSubmitLeaveRequest() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: submitLeaveRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.hris.leaveBalance });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.hris.leaves });
      pushToast('Pengajuan cuti berhasil dikirim.', ToastVariant.Success);
    },
  });
}
