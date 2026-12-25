import { useMutation, useQueryClient } from '@tanstack/react-query';
import { submitOvertimeRequest } from '@/features/hris/api/submitOvertimeRequest.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useSubmitOvertimeRequest() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: submitOvertimeRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.hris.overtimes });
      pushToast('Pengajuan lembur berhasil dikirim.', ToastVariant.Success);
    },
  });
}
