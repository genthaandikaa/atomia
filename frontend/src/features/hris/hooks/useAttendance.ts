import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getAttendanceToday } from '@/features/hris/api/getAttendanceToday.api';
import { checkInAttendance, checkOutAttendance } from '@/features/hris/api/submitAttendance.api';
import { QUERY_KEYS } from '@/shared/constants/query-keys';
import { ToastVariant, useToastStore } from '@/shared/stores/useToastStore';

export function useTodayAttendance() {
  return useQuery({
    queryKey: QUERY_KEYS.hris.attendanceToday,
    queryFn: getAttendanceToday,
  });
}

export function useCheckInAttendance() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: checkInAttendance,
    onSuccess: (record) => {
      queryClient.setQueryData(QUERY_KEYS.hris.attendanceToday, record);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.hris.attendanceToday });
      pushToast('Jam masuk berhasil dicatat.', ToastVariant.Success);
    },
  });
}

export function useCheckOutAttendance() {
  const queryClient = useQueryClient();
  const pushToast = useToastStore((state) => state.pushToast);

  return useMutation({
    mutationFn: checkOutAttendance,
    onSuccess: (record) => {
      queryClient.setQueryData(QUERY_KEYS.hris.attendanceToday, record);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.hris.attendanceToday });
      pushToast('Jam pulang berhasil dicatat.', ToastVariant.Success);
    },
  });
}
